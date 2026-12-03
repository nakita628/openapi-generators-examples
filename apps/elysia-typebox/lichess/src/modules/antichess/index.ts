import { Elysia } from 'elysia'
import { TablebaseJsonSchema, TablebaseMoveSchema } from '../../components/schemas'
import { AntichessModel } from './model'

export const antichess = new Elysia()
  .model({ TablebaseJson: TablebaseJsonSchema, TablebaseMove: TablebaseMoveSchema })
  .get('/antichess', ({ query }) => { throw new Error('Not implemented') }, {
    query: AntichessModel.antichessAtomicQuery,
    response: { 200: 'TablebaseJson' },
    detail: {
      tags: ['Tablebase'],
      summary: 'Tablebase lookup for Antichess',
      description: '**Endpoint: <https://tablebase.lichess.org>**\n',
      operationId: 'antichessAtomic',
    },
  })
