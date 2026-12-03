import { Elysia } from 'elysia'
import {
  InputCollectionSearchSchema,
  OutputCollectionStringSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CollectionendswithstringModel } from './model'

export const collectionendswithstring = new Elysia()
  .model({
    InputCollectionSearch: InputCollectionSearchSchema,
    OutputCollectionString: OutputCollectionStringSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CollectionEndsWithString', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCollectionSearch',
    response: { 200: 'OutputCollectionString', 400: 'OutputString' },
    detail: {
      tags: ['Collections'],
      summary: 'Collections - Ends with string',
      description: 'Determine if any items in a collection end with a specific string',
      operationId: 'CollectionEndsWithString',
    },
  })
