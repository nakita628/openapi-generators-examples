import { Elysia } from 'elysia'
import { TablebaseJsonSchema, TablebaseMoveSchema } from '../../components/schemas'
import { StandardModel } from './model'

export const standard = new Elysia()
  .model({ TablebaseJson: TablebaseJsonSchema, TablebaseMove: TablebaseMoveSchema })
  .get('/standard', ({ query }) => { throw new Error('Not implemented') }, {
    query: StandardModel.tablebaseStandardQuery,
    response: { 200: 'TablebaseJson' },
    detail: {
      tags: ['Tablebase'],
      summary: 'Tablebase lookup',
      description:
        '**Endpoint: <https://tablebase.lichess.org>**\n\nExample: `curl http://tablebase.lichess.org/standard?fen=4k3/6KP/8/8/8/8/7p/8_w_-_-_0_1`\n',
      operationId: 'tablebaseStandard',
    },
  })
