import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DiscoverPollEndpointRequestSchema,
  DiscoverPollEndpointResponseSchema,
  ServerExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113DiscoverpollendpointModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Discoverpollendpoint = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DiscoverPollEndpointRequest: DiscoverPollEndpointRequestSchema,
    DiscoverPollEndpointResponse: DiscoverPollEndpointResponseSchema,
    ServerException: ServerExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DiscoverPollEndpoint',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerservicev20141113DiscoverpollendpointModel.DiscoverPollEndpointHeaders,
      body: 'DiscoverPollEndpointRequest',
      response: {
        200: 'DiscoverPollEndpointResponse',
        480: 'ServerException',
        481: 'ClientException',
      },
      detail: {
        tags: [],
        description:
          '<note> <p>This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent.</p> </note> <p>Returns an endpoint for the Amazon ECS agent to poll for updates.</p>',
        operationId: 'DiscoverPollEndpoint',
      },
    },
  )
