import { Elysia, t } from 'elysia'
import { StatusModel } from './model'

export const status = new Elysia()
  .get('/status/:codes', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatusModel.getStatusByCodesParams,
    response: { 100: t.Void(), 200: t.Void(), 300: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Status codes'],
      summary: 'Return status code or random status code if more than one are given',
      operationId: 'getStatusByCodes',
    },
  })
  .put('/status/:codes', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatusModel.putStatusByCodesParams,
    response: { 100: t.Void(), 200: t.Void(), 300: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Status codes'],
      summary: 'Return status code or random status code if more than one are given',
      operationId: 'putStatusByCodes',
    },
  })
  .post('/status/:codes', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatusModel.postStatusByCodesParams,
    response: { 100: t.Void(), 200: t.Void(), 300: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Status codes'],
      summary: 'Return status code or random status code if more than one are given',
      operationId: 'postStatusByCodes',
    },
  })
  .delete('/status/:codes', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatusModel.deleteStatusByCodesParams,
    response: { 100: t.Void(), 200: t.Void(), 300: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Status codes'],
      summary: 'Return status code or random status code if more than one are given',
      operationId: 'deleteStatusByCodes',
    },
  })
  .patch('/status/:codes', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatusModel.patchStatusByCodesParams,
    response: { 100: t.Void(), 200: t.Void(), 300: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Status codes'],
      summary: 'Return status code or random status code if more than one are given',
      operationId: 'patchStatusByCodes',
    },
  })
