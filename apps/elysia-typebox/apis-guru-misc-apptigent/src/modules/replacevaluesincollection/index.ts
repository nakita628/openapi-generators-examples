import { Elysia } from 'elysia'
import {
  InputCollectionReplaceSchema,
  OutputCollectionResultSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { ReplacevaluesincollectionModel } from './model'

export const replacevaluesincollection = new Elysia()
  .model({
    InputCollectionReplace: InputCollectionReplaceSchema,
    OutputCollectionResult: OutputCollectionResultSchema,
    OutputString: OutputStringSchema,
  })
  .post('/ReplaceValuesInCollection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCollectionReplace',
    response: { 200: 'OutputCollectionResult', 400: 'OutputString' },
    detail: {
      tags: ['Collections'],
      summary: 'Collections - Replace values in collection',
      description: 'Replace whole or partial strings in a collection',
      operationId: 'ReplaceValuesInCollection',
    },
  })
