import { Elysia, t } from 'elysia'
import { V1Model } from './model'

export const v1 = new Elysia().get('/v1/email/free', ({ query }) => { throw new Error('Not implemented') }, {
  query: V1Model.getV1EmailFreeQuery,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    description:
      'The Free Email Checker API does validation on a single email address and returns if it is from a free email provider in either JSON or XML format.',
    operationId: 'getV1EmailFree',
  },
})
