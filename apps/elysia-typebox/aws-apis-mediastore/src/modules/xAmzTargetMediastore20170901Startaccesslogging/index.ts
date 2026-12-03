import { Elysia } from 'elysia'
import {
  ContainerInUseExceptionSchema,
  ContainerNameSchema,
  ContainerNotFoundExceptionSchema,
  InternalServerErrorSchema,
  StartAccessLoggingInputSchema,
  StartAccessLoggingOutputSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901StartaccessloggingModel } from './model'

export const xAmzTargetMediastore20170901Startaccesslogging = new Elysia()
  .model({
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerName: ContainerNameSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    StartAccessLoggingInput: StartAccessLoggingInputSchema,
    StartAccessLoggingOutput: StartAccessLoggingOutputSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.StartAccessLogging', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901StartaccessloggingModel.StartAccessLoggingHeaders,
    body: 'StartAccessLoggingInput',
    response: {
      200: 'StartAccessLoggingOutput',
      480: 'ContainerInUseException',
      481: 'ContainerNotFoundException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Starts access logging on the specified container. When you enable access logging on a container, MediaStore delivers access logs for objects stored in that container to Amazon CloudWatch Logs.',
      operationId: 'StartAccessLogging',
    },
  })
