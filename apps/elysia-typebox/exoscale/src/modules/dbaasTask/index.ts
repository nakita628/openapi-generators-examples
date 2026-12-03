import { Elysia } from 'elysia'
import { DbaasTaskSchema } from '../../components/schemas'
import { DbaasTaskModel } from './model'

export const dbaasTask = new Elysia()
  .model({ DbaasTask: DbaasTaskSchema })
  .get('/dbaas-task/:service/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DbaasTaskModel.getDbaasTaskParams,
    response: { 200: 'DbaasTask' },
    detail: {
      tags: ['dbaas'],
      summary: 'Get a DBaaS task',
      description: 'Get a DBaaS task',
      operationId: 'get-dbaas-task',
    },
  })
