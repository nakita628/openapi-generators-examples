import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { DagsourcesModel } from './model'

export const dagsources = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/dagSources/:file_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: DagsourcesModel.get_dag_sourceParams,
    response: {
      200: DagsourcesModel.get_dag_sourceResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
    },
    detail: {
      tags: ['DAG'],
      summary: 'Get a source code',
      description: 'Get a source code using file token.\n',
      operationId: 'get_dag_source',
    },
  })
