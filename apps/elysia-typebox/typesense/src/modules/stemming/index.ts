import { Elysia, t } from 'elysia'
import { ApiResponseSchema, StemmingDictionarySchema } from '../../components/schemas'
import { StemmingModel } from './model'

export const stemming = new Elysia()
  .model({ ApiResponse: ApiResponseSchema, StemmingDictionary: StemmingDictionarySchema })
  .get('/stemming/dictionaries', () => { throw new Error('Not implemented') }, {
    response: { 200: StemmingModel.listStemmingDictionariesResponse200 },
    detail: {
      tags: ['stemming'],
      summary: 'List all stemming dictionaries',
      description: 'Retrieve a list of all available stemming dictionaries.',
      operationId: 'listStemmingDictionaries',
    },
  })
  .get('/stemming/dictionaries/:dictionaryId', ({ params }) => { throw new Error('Not implemented') }, {
    params: StemmingModel.getStemmingDictionaryParams,
    response: { 200: 'StemmingDictionary', 404: 'ApiResponse' },
    detail: {
      tags: ['stemming'],
      summary: 'Retrieve a stemming dictionary',
      description: 'Fetch details of a specific stemming dictionary.',
      operationId: 'getStemmingDictionary',
    },
  })
  .post('/stemming/dictionaries/import', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: StemmingModel.importStemmingDictionaryQuery,
    body: StemmingModel.importStemmingDictionaryBody,
    response: { 200: t.Void(), 400: 'ApiResponse' },
    detail: {
      tags: ['stemming'],
      summary: 'Import a stemming dictionary',
      description:
        'Upload a JSONL file containing word mappings to create or update a stemming dictionary.',
      operationId: 'importStemmingDictionary',
    },
  })
