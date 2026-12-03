import { Elysia } from 'elysia'
import {
  CodedErrorSchema,
  CodedErrorBaseSchema,
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
  NonExistingChannelIdErrorSchema,
  ScheduledMessageSchema,
  ScheduledMessageBaseSchema,
} from '../../components/schemas'
import { ScheduledMessagesModel } from './model'

export const scheduledMessages = new Elysia()
  .model({
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
    NonExistingChannelIdError: NonExistingChannelIdErrorSchema,
    ScheduledMessage: ScheduledMessageSchema,
    ScheduledMessageBase: ScheduledMessageBaseSchema,
  })
  .get('/scheduled_messages', () => { throw new Error('Not implemented') }, {
    response: { 200: ScheduledMessagesModel.getScheduledMessagesResponse200 },
    detail: {
      tags: ['scheduled_messages'],
      summary: 'Get scheduled messages',
      description:
        'Fetch all [scheduled messages](/help/schedule-a-message) for\nthe current user.\n\nScheduled messages are messages the user has scheduled to be\nsent in the future via the send later feature.\n\n**Changes**: New in Zulip 7.0 (feature level 173).\n',
      operationId: 'get-scheduled-messages',
    },
  })
  .post('/scheduled_messages', ({ body }) => { throw new Error('Not implemented') }, {
    body: ScheduledMessagesModel.createScheduledMessageBody,
    response: {
      200: ScheduledMessagesModel.createScheduledMessageResponse200,
      400: ScheduledMessagesModel.createScheduledMessageResponse400,
    },
    detail: {
      tags: ['scheduled_messages'],
      summary: 'Create a scheduled message',
      description:
        'Create a new [scheduled message](/help/schedule-a-message).\n\n**Changes**: In Zulip 7.0 (feature level 184), moved support for\n[editing a scheduled message](/api/update-scheduled-message) to a\nseparate API endpoint, which removed the `scheduled_message_id`\nparameter from this endpoint.\n\nNew in Zulip 7.0 (feature level 179).\n',
      operationId: 'create-scheduled-message',
    },
  })
  .delete('/scheduled_messages/:scheduled_message_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScheduledMessagesModel.deleteScheduledMessageParams,
    response: { 200: 'JsonSuccess', 404: ScheduledMessagesModel.deleteScheduledMessageResponse404 },
    detail: {
      tags: ['scheduled_messages'],
      summary: 'Delete a scheduled message',
      description:
        'Delete, and therefore cancel sending, a previously [scheduled\nmessage](/help/schedule-a-message).\n\n**Changes**: New in Zulip 7.0 (feature level 173).\n',
      operationId: 'delete-scheduled-message',
    },
  })
  .patch('/scheduled_messages/:scheduled_message_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ScheduledMessagesModel.updateScheduledMessageParams,
    body: ScheduledMessagesModel.updateScheduledMessageBody,
    response: {
      200: ScheduledMessagesModel.updateScheduledMessageResponse200,
      400: ScheduledMessagesModel.updateScheduledMessageResponse400,
      404: ScheduledMessagesModel.updateScheduledMessageResponse404,
    },
    detail: {
      tags: ['scheduled_messages'],
      summary: 'Edit a scheduled message',
      description:
        'Edit an existing [scheduled message](/help/schedule-a-message).\n\n**Changes**: New in Zulip 7.0 (feature level 184).\n',
      operationId: 'update-scheduled-message',
    },
  })
