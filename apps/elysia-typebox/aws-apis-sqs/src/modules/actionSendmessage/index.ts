import { Elysia, t } from 'elysia'
import {
  BinarySchema,
  BinaryListSchema,
  MessageAttributeValueSchema,
  MessageSystemAttributeValueSchema,
  StringSchema,
  StringListSchema,
} from '../../components/schemas'
import { ActionSendmessageModel } from './model'

export const actionSendmessage = new Elysia()
  .model({
    Binary: BinarySchema,
    BinaryList: BinaryListSchema,
    MessageAttributeValue: MessageAttributeValueSchema,
    MessageSystemAttributeValue: MessageSystemAttributeValueSchema,
    String: StringSchema,
    StringList: StringListSchema,
  })
  .get('/:AccountNumber/:QueueName/#Action=SendMessage', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ActionSendmessageModel.GET_SendMessageParams,
    query: ActionSendmessageModel.GET_SendMessageQuery,
    headers: ActionSendmessageModel.GET_SendMessageHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Delivers a message to the specified queue.</p> <important> <p>A message can include only XML, JSON, and unformatted text. The following Unicode characters are allowed:</p> <p> <code>#x9</code> | <code>#xA</code> | <code>#xD</code> | <code>#x20</code> to <code>#xD7FF</code> | <code>#xE000</code> to <code>#xFFFD</code> | <code>#x10000</code> to <code>#x10FFFF</code> </p> <p>Any characters not included in this list will be rejected. For more information, see the <a href="http://www.w3.org/TR/REC-xml/#charsets">W3C specification for characters</a>.</p> </important>',
      operationId: 'GET_SendMessage',
    },
  })
  .post('/#Action=SendMessage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSendmessageModel.POST_SendMessageQuery,
    headers: ActionSendmessageModel.POST_SendMessageHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Delivers a message to the specified queue.</p> <important> <p>A message can include only XML, JSON, and unformatted text. The following Unicode characters are allowed:</p> <p> <code>#x9</code> | <code>#xA</code> | <code>#xD</code> | <code>#x20</code> to <code>#xD7FF</code> | <code>#xE000</code> to <code>#xFFFD</code> | <code>#x10000</code> to <code>#x10FFFF</code> </p> <p>Any characters not included in this list will be rejected. For more information, see the <a href="http://www.w3.org/TR/REC-xml/#charsets">W3C specification for characters</a>.</p> </important>',
      operationId: 'POST_SendMessage',
    },
  })
