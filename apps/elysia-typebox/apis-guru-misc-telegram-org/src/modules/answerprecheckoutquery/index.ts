import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { AnswerprecheckoutqueryModel } from './model'

export const answerprecheckoutquery = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/answerPreCheckoutQuery', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnswerprecheckoutqueryModel.postAnswerPreCheckoutQueryBody,
    response: {
      200: AnswerprecheckoutqueryModel.postAnswerPreCheckoutQueryResponse200,
      default: 'Error',
    },
    detail: {
      tags: [],
      description:
        'Once the user has confirmed their payment and shipping details, the Bot API sends the final confirmation in the form of an [Update](https://core.telegram.org/bots/api/#update) with the field *pre\\_checkout\\_query*. Use this method to respond to such pre-checkout queries. On success, True is returned. **Note:** The Bot API must receive an answer within 10 seconds after the pre-checkout query was sent.',
      operationId: 'postAnswerPreCheckoutQuery',
    },
  })
