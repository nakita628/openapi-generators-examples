import { Elysia } from 'elysia'
import {
  InputCollectionModifySchema,
  OutputCollectionResultSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { AddtocollectionModel } from './model'

export const addtocollection = new Elysia()
  .model({
    InputCollectionModify: InputCollectionModifySchema,
    OutputCollectionResult: OutputCollectionResultSchema,
    OutputString: OutputStringSchema,
  })
  .post('/AddToCollection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCollectionModify',
    response: { 200: 'OutputCollectionResult', 400: 'OutputString' },
    detail: {
      tags: ['Collections'],
      summary: 'Collections - Add to collection',
      description: 'Add an item to a collection',
      operationId: 'AddToCollection',
    },
  })
