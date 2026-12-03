import { Elysia } from 'elysia'
import {
  ApiResponseSchema,
  CurationExcludeSchema,
  CurationIncludeSchema,
  CurationItemCreateSchemaSchema,
  CurationItemDeleteSchemaSchema,
  CurationItemSchemaSchema,
  CurationRuleSchema,
  CurationSetCreateSchemaSchema,
  CurationSetDeleteSchemaSchema,
  CurationSetSchemaSchema,
} from '../../components/schemas'
import { CurationSetsModel } from './model'

export const curationSets = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    CurationExclude: CurationExcludeSchema,
    CurationInclude: CurationIncludeSchema,
    CurationItemCreateSchema: CurationItemCreateSchemaSchema,
    CurationItemDeleteSchema: CurationItemDeleteSchemaSchema,
    CurationItemSchema: CurationItemSchemaSchema,
    CurationRule: CurationRuleSchema,
    CurationSetCreateSchema: CurationSetCreateSchemaSchema,
    CurationSetDeleteSchema: CurationSetDeleteSchemaSchema,
    CurationSetSchema: CurationSetSchemaSchema,
  })
  .get('/curation_sets', () => { throw new Error('Not implemented') }, {
    response: { 200: CurationSetsModel.retrieveCurationSetsResponse200 },
    detail: {
      tags: ['curation_sets'],
      summary: 'List all curation sets',
      description: 'Retrieve all curation sets',
      operationId: 'retrieveCurationSets',
    },
  })
  .get('/curation_sets/:curationSetName', ({ params }) => { throw new Error('Not implemented') }, {
    params: CurationSetsModel.retrieveCurationSetParams,
    response: { 200: 'CurationSetSchema', 404: 'ApiResponse' },
    detail: {
      tags: ['curation_sets'],
      summary: 'Retrieve a curation set',
      description: 'Retrieve a specific curation set by its name',
      operationId: 'retrieveCurationSet',
    },
  })
  .put('/curation_sets/:curationSetName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CurationSetsModel.upsertCurationSetParams,
    body: 'CurationSetCreateSchema',
    response: { 200: 'CurationSetSchema', 400: 'ApiResponse' },
    detail: {
      tags: ['curation_sets'],
      summary: 'Create or update a curation set',
      description: 'Create or update a curation set with the given name',
      operationId: 'upsertCurationSet',
    },
  })
  .delete('/curation_sets/:curationSetName', ({ params }) => { throw new Error('Not implemented') }, {
    params: CurationSetsModel.deleteCurationSetParams,
    response: { 200: 'CurationSetDeleteSchema', 404: 'ApiResponse' },
    detail: {
      tags: ['curation_sets'],
      summary: 'Delete a curation set',
      description: 'Delete a specific curation set by its name',
      operationId: 'deleteCurationSet',
    },
  })
  .get('/curation_sets/:curationSetName/items', ({ params }) => { throw new Error('Not implemented') }, {
    params: CurationSetsModel.retrieveCurationSetItemsParams,
    response: { 200: CurationSetsModel.retrieveCurationSetItemsResponse200, 404: 'ApiResponse' },
    detail: {
      tags: ['curation_sets'],
      summary: 'List items in a curation set',
      description: 'Retrieve all curation items in a set',
      operationId: 'retrieveCurationSetItems',
    },
  })
  .get('/curation_sets/:curationSetName/items/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CurationSetsModel.retrieveCurationSetItemParams,
    response: { 200: 'CurationItemSchema', 404: 'ApiResponse' },
    detail: {
      tags: ['curation_sets'],
      summary: 'Retrieve a curation set item',
      description: 'Retrieve a specific curation item by its id',
      operationId: 'retrieveCurationSetItem',
    },
  })
  .put('/curation_sets/:curationSetName/items/:itemId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CurationSetsModel.upsertCurationSetItemParams,
    body: 'CurationItemCreateSchema',
    response: { 200: 'CurationItemSchema', 400: 'ApiResponse' },
    detail: {
      tags: ['curation_sets'],
      summary: 'Create or update a curation set item',
      description: 'Create or update a curation set item with the given id',
      operationId: 'upsertCurationSetItem',
    },
  })
  .delete('/curation_sets/:curationSetName/items/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CurationSetsModel.deleteCurationSetItemParams,
    response: { 200: 'CurationItemDeleteSchema', 404: 'ApiResponse' },
    detail: {
      tags: ['curation_sets'],
      summary: 'Delete a curation set item',
      description: 'Delete a specific curation item by its id',
      operationId: 'deleteCurationSetItem',
    },
  })
