import { Elysia, t } from 'elysia'
import {
  CalculatediscountsandtaxesBundlesRequestSchema,
  ItemSchema,
  ParamSchema,
} from '../../components/schemas'
import { PubModel } from './model'

export const pub = new Elysia()
  .model({
    CalculatediscountsandtaxesBundlesRequest: CalculatediscountsandtaxesBundlesRequestSchema,
    Item: ItemSchema,
    Param: ParamSchema,
  })
  .post('/pub/bundles', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PubModel.CalculatediscountsandtaxesBundlesHeaders,
    body: 'CalculatediscountsandtaxesBundlesRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Bundles'],
      summary: 'Calculate discounts and taxes (Bundles)',
      description: 'Calculate discounts and taxes',
      operationId: 'Calculatediscountsandtaxes(Bundles)',
    },
  })
