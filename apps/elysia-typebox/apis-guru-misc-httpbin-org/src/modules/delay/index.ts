import { Elysia, t } from 'elysia'
import { DelayModel } from './model'

export const delay = new Elysia()
  .get('/delay/:delay', ({ params }) => { throw new Error('Not implemented') }, {
    params: DelayModel.getDelayByDelayParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Dynamic data'],
      summary: 'Returns a delayed response (max of 10 seconds).',
      operationId: 'getDelayByDelay',
    },
  })
  .put('/delay/:delay', ({ params }) => { throw new Error('Not implemented') }, {
    params: DelayModel.putDelayByDelayParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Dynamic data'],
      summary: 'Returns a delayed response (max of 10 seconds).',
      operationId: 'putDelayByDelay',
    },
  })
  .post('/delay/:delay', ({ params }) => { throw new Error('Not implemented') }, {
    params: DelayModel.postDelayByDelayParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Dynamic data'],
      summary: 'Returns a delayed response (max of 10 seconds).',
      operationId: 'postDelayByDelay',
    },
  })
  .delete('/delay/:delay', ({ params }) => { throw new Error('Not implemented') }, {
    params: DelayModel.deleteDelayByDelayParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Dynamic data'],
      summary: 'Returns a delayed response (max of 10 seconds).',
      operationId: 'deleteDelayByDelay',
    },
  })
  .patch('/delay/:delay', ({ params }) => { throw new Error('Not implemented') }, {
    params: DelayModel.patchDelayByDelayParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Dynamic data'],
      summary: 'Returns a delayed response (max of 10 seconds).',
      operationId: 'patchDelayByDelay',
    },
  })
