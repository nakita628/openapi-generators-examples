import { Elysia } from 'elysia'
import {
  InputCollectionSearchSchema,
  OutputCollectionStringSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CollectioncontainsstringModel } from './model'

export const collectioncontainsstring = new Elysia()
  .model({
    InputCollectionSearch: InputCollectionSearchSchema,
    OutputCollectionString: OutputCollectionStringSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CollectionContainsString', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCollectionSearch',
    response: { 200: 'OutputCollectionString', 400: 'OutputString' },
    detail: {
      tags: ['Collections'],
      summary: 'Collections - Contains string',
      description: 'Determine if any items in a collection contain a specific string',
      operationId: 'CollectionContainsString',
    },
  })
