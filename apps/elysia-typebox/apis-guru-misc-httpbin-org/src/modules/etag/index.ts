import { Elysia, t } from 'elysia'
import { EtagModel } from './model'

export const etag = new Elysia().get('/etag/:etag', ({ params, headers }) => { throw new Error('Not implemented') }, {
  params: EtagModel.getEtagByEtagParams,
  headers: EtagModel.getEtagByEtagHeaders,
  response: { 200: t.Void(), 412: t.Void() },
  detail: {
    tags: ['Response inspection'],
    summary:
      'Assumes the resource has the given etag and responds to If-None-Match and If-Match headers appropriately.',
    operationId: 'getEtagByEtag',
  },
})
