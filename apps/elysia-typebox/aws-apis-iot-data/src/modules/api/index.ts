import { Elysia } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListNamedShadowsForThingResponseSchema,
  MethodNotAllowedExceptionSchema,
  NamedShadowListSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ShadowNameSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListNamedShadowsForThingResponse: ListNamedShadowsForThingResponseSchema,
    MethodNotAllowedException: MethodNotAllowedExceptionSchema,
    NamedShadowList: NamedShadowListSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ShadowName: ShadowNameSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get(
    '/api/things/shadow/ListNamedShadowsForThing/:thingName',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ListNamedShadowsForThingParams,
      query: ApiModel.ListNamedShadowsForThingQuery,
      headers: ApiModel.ListNamedShadowsForThingHeaders,
      response: {
        200: 'ListNamedShadowsForThingResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidRequestException',
        482: 'ThrottlingException',
        483: 'UnauthorizedException',
        484: 'ServiceUnavailableException',
        485: 'InternalFailureException',
        486: 'MethodNotAllowedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists the shadows for the specified thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListNamedShadowsForThing</a> action.</p>',
        operationId: 'ListNamedShadowsForThing',
      },
    },
  )
