import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BoxedIntegerSchema,
  ClientExceptionSchema,
  NetworkBindingSchema,
  NetworkBindingsSchema,
  ServerExceptionSchema,
  StringSchema,
  SubmitContainerStateChangeRequestSchema,
  SubmitContainerStateChangeResponseSchema,
  TransportProtocolSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113SubmitcontainerstatechangeModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Submitcontainerstatechange = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BoxedInteger: BoxedIntegerSchema,
    ClientException: ClientExceptionSchema,
    NetworkBinding: NetworkBindingSchema,
    NetworkBindings: NetworkBindingsSchema,
    ServerException: ServerExceptionSchema,
    String: StringSchema,
    SubmitContainerStateChangeRequest: SubmitContainerStateChangeRequestSchema,
    SubmitContainerStateChangeResponse: SubmitContainerStateChangeResponseSchema,
    TransportProtocol: TransportProtocolSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.SubmitContainerStateChange',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerservicev20141113SubmitcontainerstatechangeModel.SubmitContainerStateChangeHeaders,
      body: 'SubmitContainerStateChangeRequest',
      response: {
        200: 'SubmitContainerStateChangeResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          '<note> <p>This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent.</p> </note> <p>Sent to acknowledge that a container changed states.</p>',
        operationId: 'SubmitContainerStateChange',
      },
    },
  )
