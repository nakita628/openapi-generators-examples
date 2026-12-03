import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AddNotificationChannelResponseSchema,
  ChannelsSchema,
  ConflictExceptionSchema,
  InsightSeveritiesSchema,
  InsightSeveritySchema,
  InternalServerExceptionSchema,
  ListNotificationChannelsResponseSchema,
  NotificationChannelSchema,
  NotificationChannelConfigSchema,
  NotificationChannelIdSchema,
  NotificationFilterConfigSchema,
  NotificationMessageTypeSchema,
  NotificationMessageTypesSchema,
  RemoveNotificationChannelResponseSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  SnsChannelConfigSchema,
  ThrottlingExceptionSchema,
  TopicArnSchema,
  UuidNextTokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ChannelsModel } from './model'

export const channels = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AddNotificationChannelResponse: AddNotificationChannelResponseSchema,
    Channels: ChannelsSchema,
    ConflictException: ConflictExceptionSchema,
    InsightSeverities: InsightSeveritiesSchema,
    InsightSeverity: InsightSeveritySchema,
    InternalServerException: InternalServerExceptionSchema,
    ListNotificationChannelsResponse: ListNotificationChannelsResponseSchema,
    NotificationChannel: NotificationChannelSchema,
    NotificationChannelConfig: NotificationChannelConfigSchema,
    NotificationChannelId: NotificationChannelIdSchema,
    NotificationFilterConfig: NotificationFilterConfigSchema,
    NotificationMessageType: NotificationMessageTypeSchema,
    NotificationMessageTypes: NotificationMessageTypesSchema,
    RemoveNotificationChannelResponse: RemoveNotificationChannelResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    SnsChannelConfig: SnsChannelConfigSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TopicArn: TopicArnSchema,
    UuidNextToken: UuidNextTokenSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .put('/channels', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ChannelsModel.AddNotificationChannelHeaders,
    body: ChannelsModel.AddNotificationChannelBody,
    response: {
      200: 'AddNotificationChannelResponse',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ServiceQuotaExceededException',
      485: 'ThrottlingException',
      486: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p> Adds a notification channel to DevOps Guru. A notification channel is used to notify you about important DevOps Guru events, such as when an insight is generated. </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
      operationId: 'AddNotificationChannel',
    },
  })
  .post('/channels', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.ListNotificationChannelsQuery,
    headers: ChannelsModel.ListNotificationChannelsHeaders,
    body: ChannelsModel.ListNotificationChannelsBody,
    response: {
      200: 'ListNotificationChannelsResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' Returns a list of notification channels configured for DevOps Guru. Each notification channel is used to notify you when DevOps Guru generates an insight that contains information about how to improve your operations. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS). ',
      operationId: 'ListNotificationChannels',
    },
  })
  .delete('/channels/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.RemoveNotificationChannelParams,
    headers: ChannelsModel.RemoveNotificationChannelHeaders,
    response: {
      200: 'RemoveNotificationChannelResponse',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' Removes a notification channel from DevOps Guru. A notification channel is used to notify you when DevOps Guru generates an insight that contains information about how to improve your operations. ',
      operationId: 'RemoveNotificationChannel',
    },
  })
