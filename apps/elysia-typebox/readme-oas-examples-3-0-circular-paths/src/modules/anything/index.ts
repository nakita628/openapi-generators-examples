import { Elysia, t } from 'elysia'
import {
  ProductStockSchema,
  SalesLineSchema,
  OffsetSchema,
  OffsetTransitionSchema,
  RulesSchema,
} from '../../components/schemas'
import { AnythingModel } from './model'

export const anything = new Elysia()
  .model({
    ProductStock: ProductStockSchema,
    SalesLine: SalesLineSchema,
    Offset: OffsetSchema,
    OffsetTransition: OffsetTransitionSchema,
    Rules: RulesSchema,
  })
  .get('/anything', () => { throw new Error('Not implemented') }, {
    response: { 200: AnythingModel.getAnythingResponse200 },
    detail: { tags: [], operationId: 'getAnything' },
  })
  .put('/anything', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AnythingModel.putAnythingHeaders,
    response: { 200: AnythingModel.putAnythingResponse200, 201: 'SalesLine' },
    detail: {
      tags: [],
      description:
        'This operation is different because it has a circular ref array as a parameter and in its response, but not its request body.',
      operationId: 'putAnything',
    },
  })
  .post('/anything', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.postAnythingBody,
    response: { 200: t.Void() },
    detail: { tags: [], operationId: 'postAnything' },
  })
