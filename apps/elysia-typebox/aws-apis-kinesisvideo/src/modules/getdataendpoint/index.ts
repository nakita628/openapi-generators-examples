import { Elysia } from 'elysia'
import {
  ClientLimitExceededExceptionSchema,
  DataEndpointSchema,
  GetDataEndpointOutputSchema,
  InvalidArgumentExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { GetdataendpointModel } from './model'

export const getdataendpoint = new Elysia()
  .model({
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    DataEndpoint: DataEndpointSchema,
    GetDataEndpointOutput: GetDataEndpointOutputSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/getDataEndpoint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetdataendpointModel.GetDataEndpointHeaders,
    body: GetdataendpointModel.GetDataEndpointBody,
    response: {
      200: 'GetDataEndpointOutput',
      480: 'InvalidArgumentException',
      481: 'ResourceNotFoundException',
      482: 'ClientLimitExceededException',
      483: 'NotAuthorizedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets an endpoint for a specified stream for either reading or writing. Use this endpoint in your application to read from the specified stream (using the <code>GetMedia</code> or <code>GetMediaForFragmentList</code> operations) or write to it (using the <code>PutMedia</code> operation). </p> <note> <p>The returned endpoint does not have the API name appended. The client needs to add the API name to the returned endpoint.</p> </note> <p>In the request, specify the stream either by <code>StreamName</code> or <code>StreamARN</code>.</p>',
      operationId: 'GetDataEndpoint',
    },
  })
