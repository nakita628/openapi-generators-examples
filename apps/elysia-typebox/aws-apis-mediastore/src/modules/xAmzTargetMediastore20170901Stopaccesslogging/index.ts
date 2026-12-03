import { Elysia } from 'elysia'
import {
  ContainerInUseExceptionSchema,
  ContainerNameSchema,
  ContainerNotFoundExceptionSchema,
  InternalServerErrorSchema,
  StopAccessLoggingInputSchema,
  StopAccessLoggingOutputSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901StopaccessloggingModel } from './model'

export const xAmzTargetMediastore20170901Stopaccesslogging = new Elysia()
  .model({
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerName: ContainerNameSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    StopAccessLoggingInput: StopAccessLoggingInputSchema,
    StopAccessLoggingOutput: StopAccessLoggingOutputSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.StopAccessLogging', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901StopaccessloggingModel.StopAccessLoggingHeaders,
    body: 'StopAccessLoggingInput',
    response: {
      200: 'StopAccessLoggingOutput',
      480: 'ContainerInUseException',
      481: 'ContainerNotFoundException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Stops access logging on the specified container. When you stop access logging on a container, MediaStore stops sending access logs to Amazon CloudWatch Logs. These access logs are not saved and are not retrievable.',
      operationId: 'StopAccessLogging',
    },
  })
