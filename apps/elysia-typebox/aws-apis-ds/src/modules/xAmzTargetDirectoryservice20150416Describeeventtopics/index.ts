import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  CreatedDateTimeSchema,
  DescribeEventTopicsRequestSchema,
  DescribeEventTopicsResultSchema,
  DirectoryIdSchema,
  EntityDoesNotExistExceptionSchema,
  EventTopicSchema,
  EventTopicsSchema,
  InvalidParameterExceptionSchema,
  ServiceExceptionSchema,
  TopicArnSchema,
  TopicNameSchema,
  TopicNamesSchema,
  TopicStatusSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DescribeeventtopicsModel } from './model'

export const xAmzTargetDirectoryservice20150416Describeeventtopics = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    CreatedDateTime: CreatedDateTimeSchema,
    DescribeEventTopicsRequest: DescribeEventTopicsRequestSchema,
    DescribeEventTopicsResult: DescribeEventTopicsResultSchema,
    DirectoryId: DirectoryIdSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    EventTopic: EventTopicSchema,
    EventTopics: EventTopicsSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TopicArn: TopicArnSchema,
    TopicName: TopicNameSchema,
    TopicNames: TopicNamesSchema,
    TopicStatus: TopicStatusSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.DescribeEventTopics', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416DescribeeventtopicsModel.DescribeEventTopicsHeaders,
    body: 'DescribeEventTopicsRequest',
    response: {
      200: 'DescribeEventTopicsResult',
      480: 'EntityDoesNotExistException',
      481: 'InvalidParameterException',
      482: 'ClientException',
      483: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Obtains information about which Amazon SNS topics receive status messages from the specified directory.</p> <p>If no input parameters are provided, such as DirectoryId or TopicName, this request describes all of the associations in the account.</p>',
      operationId: 'DescribeEventTopics',
    },
  })
