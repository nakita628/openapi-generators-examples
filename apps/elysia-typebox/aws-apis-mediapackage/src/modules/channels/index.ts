import { Elysia } from 'elysia'
import {
  ChannelSchema,
  ConfigureLogsResponseSchema,
  CreateChannelResponseSchema,
  DeleteChannelResponseSchema,
  DescribeChannelResponseSchema,
  EgressAccessLogsSchema,
  ForbiddenExceptionSchema,
  HlsIngestSchema,
  IngestEndpointSchema,
  IngressAccessLogsSchema,
  InternalServerErrorExceptionSchema,
  ListChannelsResponseSchema,
  NotFoundExceptionSchema,
  RotateChannelCredentialsResponseSchema,
  RotateIngestEndpointCredentialsResponseSchema,
  ServiceUnavailableExceptionSchema,
  TagsSchema,
  TooManyRequestsExceptionSchema,
  UnprocessableEntityExceptionSchema,
  UpdateChannelResponseSchema,
  ListOfChannelSchema,
  ListOfIngestEndpointSchema,
  StringSchema,
} from '../../components/schemas'
import { ChannelsModel } from './model'

export const channels = new Elysia()
  .model({
    Channel: ChannelSchema,
    ConfigureLogsResponse: ConfigureLogsResponseSchema,
    CreateChannelResponse: CreateChannelResponseSchema,
    DeleteChannelResponse: DeleteChannelResponseSchema,
    DescribeChannelResponse: DescribeChannelResponseSchema,
    EgressAccessLogs: EgressAccessLogsSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    HlsIngest: HlsIngestSchema,
    IngestEndpoint: IngestEndpointSchema,
    IngressAccessLogs: IngressAccessLogsSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    ListChannelsResponse: ListChannelsResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    RotateChannelCredentialsResponse: RotateChannelCredentialsResponseSchema,
    RotateIngestEndpointCredentialsResponse: RotateIngestEndpointCredentialsResponseSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tags: TagsSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnprocessableEntityException: UnprocessableEntityExceptionSchema,
    UpdateChannelResponse: UpdateChannelResponseSchema,
    ListOfChannel: ListOfChannelSchema,
    ListOfIngestEndpoint: ListOfIngestEndpointSchema,
    String: StringSchema,
  })
  .put('/channels/:id/configure_logs', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.ConfigureLogsParams,
    headers: ChannelsModel.ConfigureLogsHeaders,
    body: ChannelsModel.ConfigureLogsBody,
    response: {
      200: 'ConfigureLogsResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: "Changes the Channel's properities to configure log subscription",
      operationId: 'ConfigureLogs',
    },
  })
  .get('/channels', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.ListChannelsQuery,
    headers: ChannelsModel.ListChannelsHeaders,
    response: {
      200: 'ListChannelsResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Returns a collection of Channels.',
      operationId: 'ListChannels',
    },
  })
  .post('/channels', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ChannelsModel.CreateChannelHeaders,
    body: ChannelsModel.CreateChannelBody,
    response: {
      200: 'CreateChannelResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Creates a new Channel.', operationId: 'CreateChannel' },
  })
  .get('/channels/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.DescribeChannelParams,
    headers: ChannelsModel.DescribeChannelHeaders,
    response: {
      200: 'DescribeChannelResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets details about a Channel.',
      operationId: 'DescribeChannel',
    },
  })
  .put('/channels/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.UpdateChannelParams,
    headers: ChannelsModel.UpdateChannelHeaders,
    body: ChannelsModel.UpdateChannelBody,
    response: {
      200: 'UpdateChannelResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Updates an existing Channel.', operationId: 'UpdateChannel' },
  })
  .delete('/channels/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.DeleteChannelParams,
    headers: ChannelsModel.DeleteChannelHeaders,
    response: {
      202: 'DeleteChannelResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Deletes an existing Channel.', operationId: 'DeleteChannel' },
  })
  .put('/channels/:id/credentials', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.RotateChannelCredentialsParams,
    headers: ChannelsModel.RotateChannelCredentialsHeaders,
    response: {
      200: 'RotateChannelCredentialsResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        "Changes the Channel's first IngestEndpoint's username and password. WARNING - This API is deprecated. Please use RotateIngestEndpointCredentials instead",
      operationId: 'RotateChannelCredentials',
    },
  })
  .put(
    '/channels/:id/ingest_endpoints/:ingest_endpoint_id/credentials',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ChannelsModel.RotateIngestEndpointCredentialsParams,
      headers: ChannelsModel.RotateIngestEndpointCredentialsHeaders,
      response: {
        200: 'RotateIngestEndpointCredentialsResponse',
        480: 'UnprocessableEntityException',
        481: 'InternalServerErrorException',
        482: 'ForbiddenException',
        483: 'NotFoundException',
        484: 'ServiceUnavailableException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          "Rotate the IngestEndpoint's username and password, as specified by the IngestEndpoint's id.",
        operationId: 'RotateIngestEndpointCredentials',
      },
    },
  )
