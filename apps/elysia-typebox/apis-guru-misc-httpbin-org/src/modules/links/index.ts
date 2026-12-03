import { Elysia, t } from 'elysia'
import { LinksModel } from './model'

export const links = new Elysia().get('/links/:n/:offset', ({ params }) => { throw new Error('Not implemented') }, {
  params: LinksModel.getLinksByNByOffsetParams,
  response: { 200: t.Void() },
  detail: {
    tags: ['Dynamic data'],
    summary: 'Generate a page containing n links to other pages which do the same.',
    operationId: 'getLinksByNByOffset',
  },
})
