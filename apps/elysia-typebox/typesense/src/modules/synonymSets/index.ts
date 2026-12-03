import { Elysia } from 'elysia'
import {
  ApiResponseSchema,
  SynonymItemDeleteSchemaSchema,
  SynonymItemSchemaSchema,
  SynonymItemUpsertSchemaSchema,
  SynonymSetCreateSchemaSchema,
  SynonymSetDeleteSchemaSchema,
  SynonymSetSchemaSchema,
} from '../../components/schemas'
import { SynonymSetsModel } from './model'

export const synonymSets = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    SynonymItemDeleteSchema: SynonymItemDeleteSchemaSchema,
    SynonymItemSchema: SynonymItemSchemaSchema,
    SynonymItemUpsertSchema: SynonymItemUpsertSchemaSchema,
    SynonymSetCreateSchema: SynonymSetCreateSchemaSchema,
    SynonymSetDeleteSchema: SynonymSetDeleteSchemaSchema,
    SynonymSetSchema: SynonymSetSchemaSchema,
  })
  .get('/synonym_sets', () => { throw new Error('Not implemented') }, {
    response: { 200: SynonymSetsModel.retrieveSynonymSetsResponse200 },
    detail: {
      tags: ['synonyms'],
      summary: 'List all synonym sets',
      description: 'Retrieve all synonym sets',
      operationId: 'retrieveSynonymSets',
    },
  })
  .get('/synonym_sets/:synonymSetName', ({ params }) => { throw new Error('Not implemented') }, {
    params: SynonymSetsModel.retrieveSynonymSetParams,
    response: { 200: 'SynonymSetSchema', 404: 'ApiResponse' },
    detail: {
      tags: ['synonyms'],
      summary: 'Retrieve a synonym set',
      description: 'Retrieve a specific synonym set by its name',
      operationId: 'retrieveSynonymSet',
    },
  })
  .put('/synonym_sets/:synonymSetName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SynonymSetsModel.upsertSynonymSetParams,
    body: 'SynonymSetCreateSchema',
    response: { 200: 'SynonymSetSchema', 400: 'ApiResponse' },
    detail: {
      tags: ['synonyms'],
      summary: 'Create or update a synonym set',
      description: 'Create or update a synonym set with the given name',
      operationId: 'upsertSynonymSet',
    },
  })
  .delete('/synonym_sets/:synonymSetName', ({ params }) => { throw new Error('Not implemented') }, {
    params: SynonymSetsModel.deleteSynonymSetParams,
    response: { 200: 'SynonymSetDeleteSchema', 404: 'ApiResponse' },
    detail: {
      tags: ['synonyms'],
      summary: 'Delete a synonym set',
      description: 'Delete a specific synonym set by its name',
      operationId: 'deleteSynonymSet',
    },
  })
  .get('/synonym_sets/:synonymSetName/items', ({ params }) => { throw new Error('Not implemented') }, {
    params: SynonymSetsModel.retrieveSynonymSetItemsParams,
    response: { 200: SynonymSetsModel.retrieveSynonymSetItemsResponse200, 404: 'ApiResponse' },
    detail: {
      tags: ['synonyms'],
      summary: 'List items in a synonym set',
      description: 'Retrieve all synonym items in a set',
      operationId: 'retrieveSynonymSetItems',
    },
  })
  .get('/synonym_sets/:synonymSetName/items/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SynonymSetsModel.retrieveSynonymSetItemParams,
    response: { 200: 'SynonymItemSchema', 404: 'ApiResponse' },
    detail: {
      tags: ['synonyms'],
      summary: 'Retrieve a synonym set item',
      description: 'Retrieve a specific synonym item by its id',
      operationId: 'retrieveSynonymSetItem',
    },
  })
  .put('/synonym_sets/:synonymSetName/items/:itemId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SynonymSetsModel.upsertSynonymSetItemParams,
    body: 'SynonymItemUpsertSchema',
    response: { 200: 'SynonymItemSchema', 400: 'ApiResponse' },
    detail: {
      tags: ['synonyms'],
      summary: 'Create or update a synonym set item',
      description: 'Create or update a synonym set item with the given id',
      operationId: 'upsertSynonymSetItem',
    },
  })
  .delete('/synonym_sets/:synonymSetName/items/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SynonymSetsModel.deleteSynonymSetItemParams,
    response: { 200: 'SynonymItemDeleteSchema', 404: 'ApiResponse' },
    detail: {
      tags: ['synonyms'],
      summary: 'Delete a synonym set item',
      description: 'Delete a specific synonym item by its id',
      operationId: 'deleteSynonymSetItem',
    },
  })
