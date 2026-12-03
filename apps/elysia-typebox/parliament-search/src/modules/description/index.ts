import { Elysia, t } from 'elysia'
import { DescriptionModel } from './model'

export const description = new Elysia().get('/description', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Description'],
    summary: 'OpenSearch description document',
    operationId: 'getDescription',
  },
})
