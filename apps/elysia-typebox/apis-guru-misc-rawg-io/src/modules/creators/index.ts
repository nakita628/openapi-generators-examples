import { Elysia } from 'elysia'
import { PersonSchema, PersonSingleSchema } from '../../components/schemas'
import { CreatorsModel } from './model'

export const creators = new Elysia()
  .model({ Person: PersonSchema, PersonSingle: PersonSingleSchema })
  .get('/creators', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreatorsModel.creators_listQuery,
    response: { 200: CreatorsModel.creators_listResponse200 },
    detail: {
      tags: ['creators'],
      summary: 'Get a list of game creators.',
      operationId: 'creators_list',
    },
  })
  .get('/creators/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CreatorsModel.creators_readParams,
    response: { 200: 'PersonSingle' },
    detail: {
      tags: ['creators'],
      summary: 'Get details of the creator.',
      operationId: 'creators_read',
    },
  })
