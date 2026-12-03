import { Elysia } from 'elysia'
import {
  InputCollectionSearchNumericSchema,
  OutputCollectionNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CollectioncontainsnumberModel } from './model'

export const collectioncontainsnumber = new Elysia()
  .model({
    InputCollectionSearchNumeric: InputCollectionSearchNumericSchema,
    OutputCollectionNumber: OutputCollectionNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CollectionContainsNumber', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCollectionSearchNumeric',
    response: { 200: 'OutputCollectionNumber', 400: 'OutputString' },
    detail: {
      tags: ['Collections'],
      summary: 'Collections - Contains number',
      description: 'Determine if a collection contains a specific number',
      operationId: 'CollectionContainsNumber',
    },
  })
