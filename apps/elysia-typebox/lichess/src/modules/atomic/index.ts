import { Elysia } from 'elysia'
import { TablebaseJsonSchema, TablebaseMoveSchema } from '../../components/schemas'
import { AtomicModel } from './model'

export const atomic = new Elysia()
  .model({ TablebaseJson: TablebaseJsonSchema, TablebaseMove: TablebaseMoveSchema })
  .get('/atomic', ({ query }) => { throw new Error('Not implemented') }, {
    query: AtomicModel.tablebaseAtomicQuery,
    response: { 200: 'TablebaseJson' },
    detail: {
      tags: ['Tablebase'],
      summary: 'Tablebase lookup for Atomic chess',
      description: '**Endpoint: <https://tablebase.lichess.org>**\n',
      operationId: 'tablebaseAtomic',
    },
  })
