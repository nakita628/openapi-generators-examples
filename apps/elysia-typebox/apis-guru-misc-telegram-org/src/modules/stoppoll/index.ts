import { Elysia } from 'elysia'
import {
  CallbackGameSchema,
  ErrorSchema,
  InlineKeyboardButtonSchema,
  InlineKeyboardMarkupSchema,
  LoginUrlSchema,
  MessageEntitySchema,
  PollSchema,
  PollOptionSchema,
  ResponseParametersSchema,
  UserSchema,
} from '../../components/schemas'
import { StoppollModel } from './model'

export const stoppoll = new Elysia()
  .model({
    CallbackGame: CallbackGameSchema,
    Error: ErrorSchema,
    InlineKeyboardButton: InlineKeyboardButtonSchema,
    InlineKeyboardMarkup: InlineKeyboardMarkupSchema,
    LoginUrl: LoginUrlSchema,
    MessageEntity: MessageEntitySchema,
    Poll: PollSchema,
    PollOption: PollOptionSchema,
    ResponseParameters: ResponseParametersSchema,
    User: UserSchema,
  })
  .post('/stopPoll', ({ body }) => { throw new Error('Not implemented') }, {
    body: StoppollModel.postStopPollBody,
    response: { 200: StoppollModel.postStopPollResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method to stop a poll which was sent by the bot. On success, the stopped [Poll](https://core.telegram.org/bots/api/#poll) with the final results is returned.',
      operationId: 'postStopPoll',
    },
  })
