import { Elysia } from 'elysia'
import { ProcessSchema } from '../../components/schemas'
import { ProcessesModel } from './model'

export const processes = new Elysia()
  .model({ Process: ProcessSchema })
  .get('/processes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Process' },
    detail: {
      tags: ['processes'],
      summary: 'Get process list.',
      description: 'This GET-Method lists all on logoraisr available processes.',
      operationId: 'processes_list',
    },
  })
