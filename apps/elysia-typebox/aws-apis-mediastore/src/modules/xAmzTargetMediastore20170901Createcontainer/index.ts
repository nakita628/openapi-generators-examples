import { Elysia } from 'elysia'
import {
  ContainerSchema,
  ContainerARNSchema,
  ContainerAccessLoggingEnabledSchema,
  ContainerInUseExceptionSchema,
  ContainerNameSchema,
  ContainerStatusSchema,
  CreateContainerInputSchema,
  CreateContainerOutputSchema,
  EndpointSchema,
  InternalServerErrorSchema,
  LimitExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TimeStampSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901CreatecontainerModel } from './model'

export const xAmzTargetMediastore20170901Createcontainer = new Elysia()
  .model({
    Container: ContainerSchema,
    ContainerARN: ContainerARNSchema,
    ContainerAccessLoggingEnabled: ContainerAccessLoggingEnabledSchema,
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerName: ContainerNameSchema,
    ContainerStatus: ContainerStatusSchema,
    CreateContainerInput: CreateContainerInputSchema,
    CreateContainerOutput: CreateContainerOutputSchema,
    Endpoint: EndpointSchema,
    InternalServerError: InternalServerErrorSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    TimeStamp: TimeStampSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.CreateContainer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901CreatecontainerModel.CreateContainerHeaders,
    body: 'CreateContainerInput',
    response: {
      200: 'CreateContainerOutput',
      480: 'ContainerInUseException',
      481: 'LimitExceededException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Creates a storage container to hold objects. A container is similar to a bucket in the Amazon S3 service.',
      operationId: 'CreateContainer',
    },
  })
