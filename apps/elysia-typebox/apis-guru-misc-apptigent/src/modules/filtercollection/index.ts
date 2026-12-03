import { Elysia } from 'elysia'
import {
  InputCollectionFilterSchema,
  OutputCollectionResultSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { FiltercollectionModel } from './model'

export const filtercollection = new Elysia()
  .model({
    InputCollectionFilter: InputCollectionFilterSchema,
    OutputCollectionResult: OutputCollectionResultSchema,
    OutputString: OutputStringSchema,
  })
  .post('/FilterCollection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCollectionFilter',
    response: { 200: 'OutputCollectionResult', 400: 'OutputString' },
    detail: {
      tags: ['Collections'],
      summary: 'Collections - Filter collection',
      description: 'Filter a collection of strings by keyword',
      operationId: 'FilterCollection',
    },
  })
