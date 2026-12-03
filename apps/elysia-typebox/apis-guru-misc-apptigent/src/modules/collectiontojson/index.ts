import { Elysia } from 'elysia'
import { InputCollectionConversionSchema, OutputStringSchema } from '../../components/schemas'
import { CollectiontojsonModel } from './model'

export const collectiontojson = new Elysia()
  .model({
    InputCollectionConversion: InputCollectionConversionSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CollectionToJSON', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCollectionConversion',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Collections'],
      summary: 'Collections - Collection to JSON',
      description: 'Convert a collection to a named JSON object',
      operationId: 'CollectionToJSON',
    },
  })
