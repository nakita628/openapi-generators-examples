import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { AnswercallbackqueryModel } from './model'

export const answercallbackquery = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/answerCallbackQuery', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnswercallbackqueryModel.postAnswerCallbackQueryBody,
    response: {
      200: AnswercallbackqueryModel.postAnswerCallbackQueryResponse200,
      default: 'Error',
    },
    detail: {
      tags: [],
      description:
        'Use this method to send answers to callback queries sent from [inline keyboards](/bots#inline-keyboards-and-on-the-fly-updating). The answer will be displayed to the user as a notification at the top of the chat screen or as an alert. On success, *True* is returned.\n\nAlternatively, the user can be redirected to the specified Game URL. For this option to work, you must first create a game for your bot via [@Botfather](https://t.me/botfather) and accept the terms. Otherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.',
      operationId: 'postAnswerCallbackQuery',
    },
  })
