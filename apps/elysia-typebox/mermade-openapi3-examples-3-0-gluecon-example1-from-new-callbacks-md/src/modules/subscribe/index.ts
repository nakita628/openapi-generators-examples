import { Elysia, t } from 'elysia'
import { SubscribeModel } from './model'

export const subscribe = new Elysia().post('/subscribe', ({ body }) => { throw new Error('Not implemented') }, {
  body: SubscribeModel.postSubscribeBody,
  response: { 201: t.Void() },
  detail: {
    tags: [],
    operationId: 'postSubscribe',
    callbacks: {
      mainHook: {
        '$request.body#/url': {
          post: { responses: { '200': { description: 'webhook successfully processed' } } },
        },
      },
    },
  },
})
