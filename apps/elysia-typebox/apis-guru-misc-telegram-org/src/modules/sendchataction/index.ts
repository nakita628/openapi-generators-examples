import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { SendchatactionModel } from './model'

export const sendchataction = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/sendChatAction', ({ body }) => { throw new Error('Not implemented') }, {
    body: SendchatactionModel.postSendChatActionBody,
    response: { 200: SendchatactionModel.postSendChatActionResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        "Use this method when you need to tell the user that something is happening on the bot's side. The status is set for 5 seconds or less (when a message arrives from your bot, Telegram clients clear its typing status). Returns *True* on success.\n\nExample: The [ImageBot](https://t.me/imagebot) needs some time to process a request and upload the image. Instead of sending a text message along the lines of “Retrieving image, please wait…”, the bot may use [sendChatAction](https://core.telegram.org/bots/api/#sendchataction) with *action* = *upload\\_photo*. The user will see a “sending photo” status for the bot.\n\nWe only recommend using this method when a response from the bot will take a **noticeable** amount of time to arrive.",
      operationId: 'postSendChatAction',
    },
  })
