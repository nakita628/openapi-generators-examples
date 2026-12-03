import { Elysia } from 'elysia'
import {
  ContainerSchema,
  ContainerARNSchema,
  ContainerAccessLoggingEnabledSchema,
  ContainerListSchema,
  ContainerListLimitSchema,
  ContainerNameSchema,
  ContainerStatusSchema,
  EndpointSchema,
  InternalServerErrorSchema,
  ListContainersInputSchema,
  ListContainersOutputSchema,
  PaginationTokenSchema,
  TimeStampSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901ListcontainersModel } from './model'

export const xAmzTargetMediastore20170901Listcontainers = new Elysia()
  .model({
    Container: ContainerSchema,
    ContainerARN: ContainerARNSchema,
    ContainerAccessLoggingEnabled: ContainerAccessLoggingEnabledSchema,
    ContainerList: ContainerListSchema,
    ContainerListLimit: ContainerListLimitSchema,
    ContainerName: ContainerNameSchema,
    ContainerStatus: ContainerStatusSchema,
    Endpoint: EndpointSchema,
    InternalServerError: InternalServerErrorSchema,
    ListContainersInput: ListContainersInputSchema,
    ListContainersOutput: ListContainersOutputSchema,
    PaginationToken: PaginationTokenSchema,
    TimeStamp: TimeStampSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.ListContainers', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetMediastore20170901ListcontainersModel.ListContainersQuery,
    headers: XAmzTargetMediastore20170901ListcontainersModel.ListContainersHeaders,
    body: 'ListContainersInput',
    response: { 200: 'ListContainersOutput', 480: 'InternalServerError' },
    detail: {
      tags: [],
      description:
        '<p>Lists the properties of all containers in AWS Elemental MediaStore. </p> <p>You can query to receive all the containers in one response. Or you can include the <code>MaxResults</code> parameter to receive a limited number of containers in each response. In this case, the response includes a token. To get the next set of containers, send the command again, this time with the <code>NextToken</code> parameter (with the returned token as its value). The next set of responses appears, with a token if there are still more containers to receive. </p> <p>See also <a>DescribeContainer</a>, which gets the properties of one container. </p>',
      operationId: 'ListContainers',
    },
  })
