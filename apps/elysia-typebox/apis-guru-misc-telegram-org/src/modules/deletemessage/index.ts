import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { DeletemessageModel } from './model'

export const deletemessage = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/deleteMessage', ({ body }) => { throw new Error('Not implemented') }, {
    body: DeletemessageModel.postDeleteMessageBody,
    response: { 200: DeletemessageModel.postDeleteMessageResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method to delete a message, including service messages, with the following limitations:  \n\\- A message can only be deleted if it was sent less than 48 hours ago.  \n\\- A dice message in a private chat can only be deleted if it was sent more than 24 hours ago.  \n\\- Bots can delete outgoing messages in private chats, groups, and supergroups.  \n\\- Bots can delete incoming messages in private chats.  \n\\- Bots granted *can\\_post\\_messages* permissions can delete outgoing messages in channels.  \n\\- If the bot is an administrator of a group, it can delete any message there.  \n\\- If the bot has *can\\_delete\\_messages* permission in a supergroup or a channel, it can delete any message there.  \nReturns *True* on success.',
      operationId: 'postDeleteMessage',
    },
  })
