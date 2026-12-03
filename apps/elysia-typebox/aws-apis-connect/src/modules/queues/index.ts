import { Elysia, t } from 'elysia'
import {
  ARNSchema,
  CommonNameLength127Schema,
  ContactFlowIdSchema,
  CreateQueueResponseSchema,
  DescribeQueueResponseSchema,
  DuplicateResourceExceptionSchema,
  HoursOfOperationIdSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ListQueueQuickConnectsResponseSchema,
  NextTokenSchema,
  OutboundCallerConfigSchema,
  OutboundCallerIdNameSchema,
  PhoneNumberIdSchema,
  QueueSchema,
  QueueDescriptionSchema,
  QueueIdSchema,
  QueueMaxContactsSchema,
  QueueStatusSchema,
  QuickConnectIdSchema,
  QuickConnectNameSchema,
  QuickConnectSummarySchema,
  QuickConnectSummaryListSchema,
  QuickConnectTypeSchema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { QueuesModel } from './model'

export const queues = new Elysia()
  .model({
    ARN: ARNSchema,
    CommonNameLength127: CommonNameLength127Schema,
    ContactFlowId: ContactFlowIdSchema,
    CreateQueueResponse: CreateQueueResponseSchema,
    DescribeQueueResponse: DescribeQueueResponseSchema,
    DuplicateResourceException: DuplicateResourceExceptionSchema,
    HoursOfOperationId: HoursOfOperationIdSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListQueueQuickConnectsResponse: ListQueueQuickConnectsResponseSchema,
    NextToken: NextTokenSchema,
    OutboundCallerConfig: OutboundCallerConfigSchema,
    OutboundCallerIdName: OutboundCallerIdNameSchema,
    PhoneNumberId: PhoneNumberIdSchema,
    Queue: QueueSchema,
    QueueDescription: QueueDescriptionSchema,
    QueueId: QueueIdSchema,
    QueueMaxContacts: QueueMaxContactsSchema,
    QueueStatus: QueueStatusSchema,
    QuickConnectId: QuickConnectIdSchema,
    QuickConnectName: QuickConnectNameSchema,
    QuickConnectSummary: QuickConnectSummarySchema,
    QuickConnectSummaryList: QuickConnectSummaryListSchema,
    QuickConnectType: QuickConnectTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/queues/:InstanceId/:QueueId/associate-quick-connects',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: QueuesModel.AssociateQueueQuickConnectsParams,
      headers: QueuesModel.AssociateQueueQuickConnectsHeaders,
      body: QueuesModel.AssociateQueueQuickConnectsBody,
      response: {
        200: t.Void(),
        480: 'InvalidRequestException',
        481: 'InvalidParameterException',
        482: 'ResourceNotFoundException',
        483: 'LimitExceededException',
        484: 'ThrottlingException',
        485: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description:
          '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Associates a set of quick connects with a queue.</p>',
        operationId: 'AssociateQueueQuickConnects',
      },
    },
  )
  .put('/queues/:InstanceId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.CreateQueueParams,
    headers: QueuesModel.CreateQueueHeaders,
    body: QueuesModel.CreateQueueBody,
    response: {
      200: 'CreateQueueResponse',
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
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Creates a new queue for the specified Amazon Connect instance.</p> <important> <p>If the number being used in the input is claimed to a traffic distribution group, and you are calling this API using an instance in the Amazon Web Services Region where the traffic distribution group was created, you can use either a full phone number ARN or UUID value for the <code>OutboundCallerIdNumberId</code> value of the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_OutboundCallerConfig">OutboundCallerConfig</a> request body parameter. However, if the number is claimed to a traffic distribution group and you are calling this API using an instance in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>',
      operationId: 'CreateQueue',
    },
  })
  .get('/queues/:InstanceId/:QueueId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.DescribeQueueParams,
    headers: QueuesModel.DescribeQueueHeaders,
    response: {
      200: 'DescribeQueueResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes the specified queue.</p>',
      operationId: 'DescribeQueue',
    },
  })
  .post(
    '/queues/:InstanceId/:QueueId/disassociate-quick-connects',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: QueuesModel.DisassociateQueueQuickConnectsParams,
      headers: QueuesModel.DisassociateQueueQuickConnectsHeaders,
      body: QueuesModel.DisassociateQueueQuickConnectsBody,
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
          '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Disassociates a set of quick connects from a queue.</p>',
        operationId: 'DisassociateQueueQuickConnects',
      },
    },
  )
  .get('/queues/:InstanceId/:QueueId/quick-connects', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.ListQueueQuickConnectsParams,
    query: QueuesModel.ListQueueQuickConnectsQuery,
    headers: QueuesModel.ListQueueQuickConnectsHeaders,
    response: {
      200: 'ListQueueQuickConnectsResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Lists the quick connects associated with a queue.</p>',
      operationId: 'ListQueueQuickConnects',
    },
  })
  .post('/queues/:InstanceId/:QueueId/hours-of-operation', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.UpdateQueueHoursOfOperationParams,
    headers: QueuesModel.UpdateQueueHoursOfOperationHeaders,
    body: QueuesModel.UpdateQueueHoursOfOperationBody,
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
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the hours of operation for the specified queue.</p>',
      operationId: 'UpdateQueueHoursOfOperation',
    },
  })
  .post('/queues/:InstanceId/:QueueId/max-contacts', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.UpdateQueueMaxContactsParams,
    headers: QueuesModel.UpdateQueueMaxContactsHeaders,
    body: QueuesModel.UpdateQueueMaxContactsBody,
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
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the maximum number of contacts allowed in a queue before it is considered full.</p>',
      operationId: 'UpdateQueueMaxContacts',
    },
  })
  .post('/queues/:InstanceId/:QueueId/name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.UpdateQueueNameParams,
    headers: QueuesModel.UpdateQueueNameHeaders,
    body: QueuesModel.UpdateQueueNameBody,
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
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the name and description of a queue. At least <code>Name</code> or <code>Description</code> must be provided.</p>',
      operationId: 'UpdateQueueName',
    },
  })
  .post('/queues/:InstanceId/:QueueId/outbound-caller-config', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.UpdateQueueOutboundCallerConfigParams,
    headers: QueuesModel.UpdateQueueOutboundCallerConfigHeaders,
    body: QueuesModel.UpdateQueueOutboundCallerConfigBody,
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
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the outbound caller ID name, number, and outbound whisper flow for a specified queue.</p> <important> <p>If the number being used in the input is claimed to a traffic distribution group, and you are calling this API using an instance in the Amazon Web Services Region where the traffic distribution group was created, you can use either a full phone number ARN or UUID value for the <code>OutboundCallerIdNumberId</code> value of the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_OutboundCallerConfig">OutboundCallerConfig</a> request body parameter. However, if the number is claimed to a traffic distribution group and you are calling this API using an instance in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>',
      operationId: 'UpdateQueueOutboundCallerConfig',
    },
  })
  .post('/queues/:InstanceId/:QueueId/status', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.UpdateQueueStatusParams,
    headers: QueuesModel.UpdateQueueStatusHeaders,
    body: QueuesModel.UpdateQueueStatusBody,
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
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the status of the queue.</p>',
      operationId: 'UpdateQueueStatus',
    },
  })
