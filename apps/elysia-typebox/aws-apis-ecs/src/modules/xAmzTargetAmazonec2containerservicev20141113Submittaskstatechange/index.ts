import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AttachmentStateChangeSchema,
  AttachmentStateChangesSchema,
  BoxedIntegerSchema,
  ClientExceptionSchema,
  ContainerStateChangeSchema,
  ContainerStateChangesSchema,
  InvalidParameterExceptionSchema,
  ManagedAgentNameSchema,
  ManagedAgentStateChangeSchema,
  ManagedAgentStateChangesSchema,
  NetworkBindingSchema,
  NetworkBindingsSchema,
  ServerExceptionSchema,
  StringSchema,
  SubmitTaskStateChangeRequestSchema,
  SubmitTaskStateChangeResponseSchema,
  TimestampSchema,
  TransportProtocolSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113SubmittaskstatechangeModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Submittaskstatechange = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AttachmentStateChange: AttachmentStateChangeSchema,
    AttachmentStateChanges: AttachmentStateChangesSchema,
    BoxedInteger: BoxedIntegerSchema,
    ClientException: ClientExceptionSchema,
    ContainerStateChange: ContainerStateChangeSchema,
    ContainerStateChanges: ContainerStateChangesSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ManagedAgentName: ManagedAgentNameSchema,
    ManagedAgentStateChange: ManagedAgentStateChangeSchema,
    ManagedAgentStateChanges: ManagedAgentStateChangesSchema,
    NetworkBinding: NetworkBindingSchema,
    NetworkBindings: NetworkBindingsSchema,
    ServerException: ServerExceptionSchema,
    String: StringSchema,
    SubmitTaskStateChangeRequest: SubmitTaskStateChangeRequestSchema,
    SubmitTaskStateChangeResponse: SubmitTaskStateChangeResponseSchema,
    Timestamp: TimestampSchema,
    TransportProtocol: TransportProtocolSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.SubmitTaskStateChange',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerservicev20141113SubmittaskstatechangeModel.SubmitTaskStateChangeHeaders,
      body: 'SubmitTaskStateChangeRequest',
      response: {
        200: 'SubmitTaskStateChangeResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'AccessDeniedException',
        483: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description:
          '<note> <p>This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent.</p> </note> <p>Sent to acknowledge that a task changed states.</p>',
        operationId: 'SubmitTaskStateChange',
      },
    },
  )
