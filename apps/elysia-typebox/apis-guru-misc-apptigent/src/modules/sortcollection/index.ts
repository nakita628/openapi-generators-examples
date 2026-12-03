import { Elysia } from 'elysia'
import {
  InputCollectionSortSchema,
  OutputCollectionResultSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { SortcollectionModel } from './model'

export const sortcollection = new Elysia()
  .model({
    InputCollectionSort: InputCollectionSortSchema,
    OutputCollectionResult: OutputCollectionResultSchema,
    OutputString: OutputStringSchema,
  })
  .post('/SortCollection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCollectionSort',
    response: { 200: 'OutputCollectionResult', 400: 'OutputString' },
    detail: {
      tags: ['Collections'],
      summary: 'Collections - Sort collection',
      description: 'Sort a collection of strings',
      operationId: 'SortCollection',
    },
  })
