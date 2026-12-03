import { Elysia } from 'elysia'
import {
  InputCollectionModifySchema,
  OutputCollectionResultSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { RemovefromcollectionModel } from './model'

export const removefromcollection = new Elysia()
  .model({
    InputCollectionModify: InputCollectionModifySchema,
    OutputCollectionResult: OutputCollectionResultSchema,
    OutputString: OutputStringSchema,
  })
  .post('/RemoveFromCollection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCollectionModify',
    response: { 200: 'OutputCollectionResult', 400: 'OutputString' },
    detail: {
      tags: ['Collections'],
      summary: 'Collections - Remove from collection',
      description: 'Remove an item from a collection',
      operationId: 'RemoveFromCollection',
    },
  })
