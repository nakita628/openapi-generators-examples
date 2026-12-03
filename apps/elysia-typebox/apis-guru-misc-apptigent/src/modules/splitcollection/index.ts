import { Elysia } from 'elysia'
import {
  InputCollectionSplitSchema,
  OutputMultiCollectionSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { SplitcollectionModel } from './model'

export const splitcollection = new Elysia()
  .model({
    InputCollectionSplit: InputCollectionSplitSchema,
    OutputMultiCollection: OutputMultiCollectionSchema,
    OutputString: OutputStringSchema,
  })
  .post('/SplitCollection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCollectionSplit',
    response: { 200: 'OutputMultiCollection', 400: 'OutputString' },
    detail: {
      tags: ['Collections'],
      summary: 'Collections - Split collection',
      description: 'Split a collection of items by matching value or index',
      operationId: 'SplitCollection',
    },
  })
