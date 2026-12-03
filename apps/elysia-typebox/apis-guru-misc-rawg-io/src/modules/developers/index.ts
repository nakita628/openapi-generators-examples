import { Elysia } from 'elysia'
import { DeveloperSchema, DeveloperSingleSchema } from '../../components/schemas'
import { DevelopersModel } from './model'

export const developers = new Elysia()
  .model({ Developer: DeveloperSchema, DeveloperSingle: DeveloperSingleSchema })
  .get('/developers', ({ query }) => { throw new Error('Not implemented') }, {
    query: DevelopersModel.developers_listQuery,
    response: { 200: DevelopersModel.developers_listResponse200 },
    detail: {
      tags: ['developers'],
      summary: 'Get a list of game developers.',
      operationId: 'developers_list',
    },
  })
  .get('/developers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevelopersModel.developers_readParams,
    response: { 200: 'DeveloperSingle' },
    detail: {
      tags: ['developers'],
      summary: 'Get details of the developer.',
      operationId: 'developers_read',
    },
  })
