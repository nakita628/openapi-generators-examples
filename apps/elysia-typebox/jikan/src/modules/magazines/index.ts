import { Elysia, t } from 'elysia'
import { MagazineSchema, MagazinesSchema, PaginationSchema } from '../../components/schemas'
import { MagazinesModel } from './model'

export const magazines = new Elysia()
  .model({ Magazine: MagazineSchema, Magazines: MagazinesSchema, Pagination: PaginationSchema })
  .get('/magazines', ({ query }) => { throw new Error('Not implemented') }, {
    query: MagazinesModel.getMagazinesQuery,
    response: { 200: 'Magazines', 400: t.Void() },
    detail: { tags: ['magazines'], operationId: 'getMagazines' },
  })
