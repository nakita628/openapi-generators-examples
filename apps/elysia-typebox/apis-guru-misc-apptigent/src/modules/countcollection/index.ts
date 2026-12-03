import { Elysia } from 'elysia'
import {
  InputCollectionCountSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CountcollectionModel } from './model'

export const countcollection = new Elysia()
  .model({
    InputCollectionCount: InputCollectionCountSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CountCollection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCollectionCount',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Collections'],
      summary: 'Collections - Count collection',
      description: 'Count a collection of items',
      operationId: 'CountCollection',
    },
  })
