import { Elysia, t } from 'elysia'
import {
  IntegerSchema,
  ReservedInstancesOfferingIdSchema,
  TargetConfigurationRequestSchema,
} from '../../components/schemas'
import { ActionGetreservedinstancesexchangequoteModel } from './model'

export const actionGetreservedinstancesexchangequote = new Elysia()
  .model({
    Integer: IntegerSchema,
    ReservedInstancesOfferingId: ReservedInstancesOfferingIdSchema,
    TargetConfigurationRequest: TargetConfigurationRequestSchema,
  })
  .get('/#Action=GetReservedInstancesExchangeQuote', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetreservedinstancesexchangequoteModel.GET_GetReservedInstancesExchangeQuoteQuery,
    headers:
      ActionGetreservedinstancesexchangequoteModel.GET_GetReservedInstancesExchangeQuoteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a quote and exchange information for exchanging one or more specified Convertible Reserved Instances for a new Convertible Reserved Instance. If the exchange cannot be performed, the reason is returned in the response. Use <a>AcceptReservedInstancesExchangeQuote</a> to perform the exchange.',
      operationId: 'GET_GetReservedInstancesExchangeQuote',
    },
  })
  .post('/#Action=GetReservedInstancesExchangeQuote', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetreservedinstancesexchangequoteModel.POST_GetReservedInstancesExchangeQuoteQuery,
    headers:
      ActionGetreservedinstancesexchangequoteModel.POST_GetReservedInstancesExchangeQuoteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a quote and exchange information for exchanging one or more specified Convertible Reserved Instances for a new Convertible Reserved Instance. If the exchange cannot be performed, the reason is returned in the response. Use <a>AcceptReservedInstancesExchangeQuote</a> to perform the exchange.',
      operationId: 'POST_GetReservedInstancesExchangeQuote',
    },
  })
