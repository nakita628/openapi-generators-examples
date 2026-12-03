import { Elysia, t } from 'elysia'
import { V1Model } from './model'

export const v1 = new Elysia().get('/v1/email/disposable', ({ query }) => { throw new Error('Not implemented') }, {
  query: V1Model.getV1EmailDisposableQuery,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    description:
      'The Disposable Email Checker API does checking on a single email address and returns if it is from a disposable email provider in either JSON or XML format.',
    operationId: 'getV1EmailDisposable',
  },
})
