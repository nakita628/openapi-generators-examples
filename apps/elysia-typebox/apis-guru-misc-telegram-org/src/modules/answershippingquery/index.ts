import { Elysia } from 'elysia'
import {
  ErrorSchema,
  LabeledPriceSchema,
  ResponseParametersSchema,
  ShippingOptionSchema,
} from '../../components/schemas'
import { AnswershippingqueryModel } from './model'

export const answershippingquery = new Elysia()
  .model({
    Error: ErrorSchema,
    LabeledPrice: LabeledPriceSchema,
    ResponseParameters: ResponseParametersSchema,
    ShippingOption: ShippingOptionSchema,
  })
  .post('/answerShippingQuery', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnswershippingqueryModel.postAnswerShippingQueryBody,
    response: {
      200: AnswershippingqueryModel.postAnswerShippingQueryResponse200,
      default: 'Error',
    },
    detail: {
      tags: [],
      description:
        'If you sent an invoice requesting a shipping address and the parameter *is\\_flexible* was specified, the Bot API will send an [Update](https://core.telegram.org/bots/api/#update) with a *shipping\\_query* field to the bot. Use this method to reply to shipping queries. On success, True is returned.',
      operationId: 'postAnswerShippingQuery',
    },
  })
