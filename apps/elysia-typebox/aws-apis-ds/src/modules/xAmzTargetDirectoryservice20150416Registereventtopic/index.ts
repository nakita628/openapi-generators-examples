import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DirectoryIdSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  RegisterEventTopicRequestSchema,
  RegisterEventTopicResultSchema,
  ServiceExceptionSchema,
  TopicNameSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416RegistereventtopicModel } from './model'

export const xAmzTargetDirectoryservice20150416Registereventtopic = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    RegisterEventTopicRequest: RegisterEventTopicRequestSchema,
    RegisterEventTopicResult: RegisterEventTopicResultSchema,
    ServiceException: ServiceExceptionSchema,
    TopicName: TopicNameSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.RegisterEventTopic', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416RegistereventtopicModel.RegisterEventTopicHeaders,
    body: 'RegisterEventTopicRequest',
    response: {
      200: 'RegisterEventTopicResult',
      480: 'EntityDoesNotExistException',
      481: 'InvalidParameterException',
      482: 'ClientException',
      483: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        'Associates a directory with an Amazon SNS topic. This establishes the directory as a publisher to the specified Amazon SNS topic. You can then receive email or text (SMS) messages when the status of your directory changes. You get notified if your directory goes from an Active status to an Impaired or Inoperable status. You also receive a notification when the directory returns to an Active status.',
      operationId: 'RegisterEventTopic',
    },
  })
