import { Elysia } from 'elysia'
import {
  CallbackGameSchema,
  ErrorSchema,
  ForceReplySchema,
  InlineKeyboardButtonSchema,
  InlineKeyboardMarkupSchema,
  KeyboardButtonSchema,
  KeyboardButtonPollTypeSchema,
  LoginUrlSchema,
  MessageEntitySchema,
  MessageIdSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
  ResponseParametersSchema,
  UserSchema,
} from '../../components/schemas'
import { CopymessageModel } from './model'

export const copymessage = new Elysia()
  .model({
    CallbackGame: CallbackGameSchema,
    Error: ErrorSchema,
    ForceReply: ForceReplySchema,
    InlineKeyboardButton: InlineKeyboardButtonSchema,
    InlineKeyboardMarkup: InlineKeyboardMarkupSchema,
    KeyboardButton: KeyboardButtonSchema,
    KeyboardButtonPollType: KeyboardButtonPollTypeSchema,
    LoginUrl: LoginUrlSchema,
    MessageEntity: MessageEntitySchema,
    MessageId: MessageIdSchema,
    ReplyKeyboardMarkup: ReplyKeyboardMarkupSchema,
    ReplyKeyboardRemove: ReplyKeyboardRemoveSchema,
    ResponseParameters: ResponseParametersSchema,
    User: UserSchema,
  })
  .post('/copyMessage', ({ body }) => { throw new Error('Not implemented') }, {
    body: CopymessageModel.postCopyMessageBody,
    response: { 200: CopymessageModel.postCopyMessageResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        "Use this method to copy messages of any kind. The method is analogous to the method [forwardMessages](https://core.telegram.org/bots/api/#forwardmessages), but the copied message doesn't have a link to the original message. Returns the [MessageId](https://core.telegram.org/bots/api/#messageid) of the sent message on success.",
      operationId: 'postCopyMessage',
    },
  })
