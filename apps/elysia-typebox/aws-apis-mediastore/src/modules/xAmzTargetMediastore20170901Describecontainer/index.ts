import { Elysia } from 'elysia'
import {
  ContainerSchema,
  ContainerARNSchema,
  ContainerAccessLoggingEnabledSchema,
  ContainerNameSchema,
  ContainerNotFoundExceptionSchema,
  ContainerStatusSchema,
  DescribeContainerInputSchema,
  DescribeContainerOutputSchema,
  EndpointSchema,
  InternalServerErrorSchema,
  TimeStampSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901DescribecontainerModel } from './model'

export const xAmzTargetMediastore20170901Describecontainer = new Elysia()
  .model({
    Container: ContainerSchema,
    ContainerARN: ContainerARNSchema,
    ContainerAccessLoggingEnabled: ContainerAccessLoggingEnabledSchema,
    ContainerName: ContainerNameSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    ContainerStatus: ContainerStatusSchema,
    DescribeContainerInput: DescribeContainerInputSchema,
    DescribeContainerOutput: DescribeContainerOutputSchema,
    Endpoint: EndpointSchema,
    InternalServerError: InternalServerErrorSchema,
    TimeStamp: TimeStampSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.DescribeContainer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901DescribecontainerModel.DescribeContainerHeaders,
    body: 'DescribeContainerInput',
    response: {
      200: 'DescribeContainerOutput',
      480: 'ContainerNotFoundException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        "Retrieves the properties of the requested container. This request is commonly used to retrieve the endpoint of a container. An endpoint is a value assigned by the service when a new container is created. A container's endpoint does not change after it has been assigned. The <code>DescribeContainer</code> request returns a single <code>Container</code> object based on <code>ContainerName</code>. To return all <code>Container</code> objects that are associated with a specified AWS account, use <a>ListContainers</a>.",
      operationId: 'DescribeContainer',
    },
  })
