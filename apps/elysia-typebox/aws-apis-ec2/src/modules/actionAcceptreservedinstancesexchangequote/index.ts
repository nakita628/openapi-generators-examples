import { Elysia, t } from 'elysia'
import {
  IntegerSchema,
  ReservedInstancesOfferingIdSchema,
  TargetConfigurationRequestSchema,
} from '../../components/schemas'
import { ActionAcceptreservedinstancesexchangequoteModel } from './model'

export const actionAcceptreservedinstancesexchangequote = new Elysia()
  .model({
    Integer: IntegerSchema,
    ReservedInstancesOfferingId: ReservedInstancesOfferingIdSchema,
    TargetConfigurationRequest: TargetConfigurationRequestSchema,
  })
  .get('/#Action=AcceptReservedInstancesExchangeQuote', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionAcceptreservedinstancesexchangequoteModel.GET_AcceptReservedInstancesExchangeQuoteQuery,
    headers:
      ActionAcceptreservedinstancesexchangequoteModel.GET_AcceptReservedInstancesExchangeQuoteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Accepts the Convertible Reserved Instance exchange quote described in the <a>GetReservedInstancesExchangeQuote</a> call.',
      operationId: 'GET_AcceptReservedInstancesExchangeQuote',
    },
  })
  .post('/#Action=AcceptReservedInstancesExchangeQuote', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionAcceptreservedinstancesexchangequoteModel.POST_AcceptReservedInstancesExchangeQuoteQuery,
    headers:
      ActionAcceptreservedinstancesexchangequoteModel.POST_AcceptReservedInstancesExchangeQuoteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Accepts the Convertible Reserved Instance exchange quote described in the <a>GetReservedInstancesExchangeQuote</a> call.',
      operationId: 'POST_AcceptReservedInstancesExchangeQuote',
    },
  })
