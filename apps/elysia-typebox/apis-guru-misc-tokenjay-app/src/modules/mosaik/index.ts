import { Elysia, t } from 'elysia'
import { MosaikModel } from './model'

export const mosaik = new Elysia()
  .get('/mosaik/babelfee', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: { tags: ['babel-fee-controller'], operationId: 'getBabelFeeOverview' },
  })
  .get('/mosaik/babelfee/newoffer', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: { tags: ['babel-fee-new-offer-controller'], operationId: 'getBabelFeeNewOffer' },
  })
  .post('/mosaik/babelfee/newoffer/doit', ({ body }) => { throw new Error('Not implemented') }, {
    body: MosaikModel.doCreateBabelBoxBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: { tags: ['babel-fee-new-offer-controller'], operationId: 'doCreateBabelBox' },
  })
  .post('/mosaik/babelfee/newoffer/new-input', ({ body }) => { throw new Error('Not implemented') }, {
    body: MosaikModel.replaceTokenAmountInputFieldsBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['babel-fee-new-offer-controller'],
      operationId: 'replaceTokenAmountInputFields',
    },
  })
  .get('/mosaik/babelfee/notificationcheck', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: { tags: ['babel-fee-controller'], operationId: 'checkForNotifications' },
  })
  .get('/mosaik/boxconsolidation', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: { tags: ['box-consolidation-controller'], operationId: 'mainApp_1' },
  })
  .get('/mosaik/boxconsolidation/consolidate/:p2pkaddress', ({ params }) => { throw new Error('Not implemented') }, {
    params: MosaikModel.epConsolidateParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: { tags: ['box-consolidation-controller'], operationId: 'epConsolidate' },
  })
  .get('/mosaik/tokenburn', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: { tags: ['token-burn-controller'], operationId: 'mainApp' },
  })
  .get('/mosaik/tokenburn/get/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: MosaikModel.getBurningTransactionParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: { tags: ['token-burn-controller'], operationId: 'getBurningTransaction' },
  })
  .post('/mosaik/tokenburn/prepare', ({ body }) => { throw new Error('Not implemented') }, {
    body: MosaikModel.prepareTransactionBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: { tags: ['token-burn-controller'], operationId: 'prepareTransaction' },
  })
