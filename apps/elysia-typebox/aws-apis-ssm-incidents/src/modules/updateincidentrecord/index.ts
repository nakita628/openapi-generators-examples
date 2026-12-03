import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ChatbotSnsConfigurationSetSchema,
  ConflictExceptionSchema,
  EmptyChatChannelSchema,
  InternalServerExceptionSchema,
  NotificationTargetItemSchema,
  ResourceNotFoundExceptionSchema,
  SnsArnSchema,
  ThrottlingExceptionSchema,
  UpdateIncidentRecordOutputSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { UpdateincidentrecordModel } from './model'

export const updateincidentrecord = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ChatbotSnsConfigurationSet: ChatbotSnsConfigurationSetSchema,
    ConflictException: ConflictExceptionSchema,
    EmptyChatChannel: EmptyChatChannelSchema,
    InternalServerException: InternalServerExceptionSchema,
    NotificationTargetItem: NotificationTargetItemSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SnsArn: SnsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateIncidentRecordOutput: UpdateIncidentRecordOutputSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/updateIncidentRecord', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdateincidentrecordModel.UpdateIncidentRecordHeaders,
    body: UpdateincidentrecordModel.UpdateIncidentRecordBody,
    response: {
      204: 'UpdateIncidentRecordOutput',
      480: 'ThrottlingException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'ConflictException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Update the details of an incident record. You can use this operation to update an incident record from the defined chat channel. For more information about using actions in chat channels, see <a href="https://docs.aws.amazon.com/incident-manager/latest/userguide/chat.html#chat-interact">Interacting through chat</a>.',
      operationId: 'UpdateIncidentRecord',
    },
  })
