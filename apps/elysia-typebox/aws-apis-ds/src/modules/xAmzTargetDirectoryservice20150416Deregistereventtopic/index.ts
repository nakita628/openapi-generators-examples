import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DeregisterEventTopicRequestSchema,
  DeregisterEventTopicResultSchema,
  DirectoryIdSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  ServiceExceptionSchema,
  TopicNameSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DeregistereventtopicModel } from './model'

export const xAmzTargetDirectoryservice20150416Deregistereventtopic = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DeregisterEventTopicRequest: DeregisterEventTopicRequestSchema,
    DeregisterEventTopicResult: DeregisterEventTopicResultSchema,
    DirectoryId: DirectoryIdSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TopicName: TopicNameSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.DeregisterEventTopic',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDirectoryservice20150416DeregistereventtopicModel.DeregisterEventTopicHeaders,
      body: 'DeregisterEventTopicRequest',
      response: {
        200: 'DeregisterEventTopicResult',
        480: 'EntityDoesNotExistException',
        481: 'InvalidParameterException',
        482: 'ClientException',
        483: 'ServiceException',
      },
      detail: {
        tags: [],
        description:
          'Removes the specified directory as a publisher to the specified Amazon SNS topic.',
        operationId: 'DeregisterEventTopic',
      },
    },
  )
