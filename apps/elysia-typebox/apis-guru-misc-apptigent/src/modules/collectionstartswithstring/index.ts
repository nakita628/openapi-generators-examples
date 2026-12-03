import { Elysia } from 'elysia'
import {
  InputCollectionSearchSchema,
  OutputCollectionStringSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CollectionstartswithstringModel } from './model'

export const collectionstartswithstring = new Elysia()
  .model({
    InputCollectionSearch: InputCollectionSearchSchema,
    OutputCollectionString: OutputCollectionStringSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CollectionStartsWithString', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCollectionSearch',
    response: { 200: 'OutputCollectionString', 400: 'OutputString' },
    detail: {
      tags: ['Collections'],
      summary: 'Collections - Starts with string',
      description: 'Determine if any items in a collection start with a specific string',
      operationId: 'CollectionStartsWithString',
    },
  })
