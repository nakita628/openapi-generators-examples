import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ApiResponseSchema,
  SynonymItemUpsertSchemaSchema,
  SynonymItemSchemaSchema,
  SynonymSetCreateSchemaSchema,
  SynonymSetSchemaSchema,
  SynonymSetDeleteSchemaSchema,
  SynonymItemDeleteSchemaSchema,
} from '../components'

export const synonymSetsHandler = new Hono()
  .get(
    '/synonym_sets',
    describeRoute({
      tags: ['synonyms'],
      summary: 'List all synonym sets',
      description: 'Retrieve all synonym sets',
      operationId: 'retrieveSynonymSets',
      responses: {
        '200': {
          description: 'List of all synonym sets',
          content: {
            'application/json': { schema: resolver(type(SynonymSetSchemaSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/synonym_sets/:synonymSetName',
    describeRoute({
      tags: ['synonyms'],
      summary: 'Retrieve a synonym set',
      description: 'Retrieve a specific synonym set by its name',
      operationId: 'retrieveSynonymSet',
      responses: {
        '200': {
          description: 'Synonym set fetched',
          content: { 'application/json': { schema: resolver(SynonymSetSchemaSchema) } },
        },
        '404': {
          description: 'Synonym set not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', type({ synonymSetName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/synonym_sets/:synonymSetName',
    describeRoute({
      tags: ['synonyms'],
      summary: 'Create or update a synonym set',
      description: 'Create or update a synonym set with the given name',
      operationId: 'upsertSynonymSet',
      responses: {
        '200': {
          description: 'Synonym set successfully created/updated',
          content: { 'application/json': { schema: resolver(SynonymSetSchemaSchema) } },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', type({ synonymSetName: 'string' })),
    validator('json', SynonymSetCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/synonym_sets/:synonymSetName',
    describeRoute({
      tags: ['synonyms'],
      summary: 'Delete a synonym set',
      description: 'Delete a specific synonym set by its name',
      operationId: 'deleteSynonymSet',
      responses: {
        '200': {
          description: 'Synonym set successfully deleted',
          content: { 'application/json': { schema: resolver(SynonymSetDeleteSchemaSchema) } },
        },
        '404': {
          description: 'Synonym set not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', type({ synonymSetName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/synonym_sets/:synonymSetName/items',
    describeRoute({
      tags: ['synonyms'],
      summary: 'List items in a synonym set',
      description: 'Retrieve all synonym items in a set',
      operationId: 'retrieveSynonymSetItems',
      responses: {
        '200': {
          description: 'List of synonym items',
          content: {
            'application/json': { schema: resolver(type(SynonymItemSchemaSchema).array()) },
          },
        },
        '404': {
          description: 'Synonym set not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', type({ synonymSetName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/synonym_sets/:synonymSetName/items/:itemId',
    describeRoute({
      tags: ['synonyms'],
      summary: 'Retrieve a synonym set item',
      description: 'Retrieve a specific synonym item by its id',
      operationId: 'retrieveSynonymSetItem',
      responses: {
        '200': {
          description: 'Synonym item fetched',
          content: { 'application/json': { schema: resolver(SynonymItemSchemaSchema) } },
        },
        '404': {
          description: 'Synonym item not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', type({ synonymSetName: 'string', itemId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/synonym_sets/:synonymSetName/items/:itemId',
    describeRoute({
      tags: ['synonyms'],
      summary: 'Create or update a synonym set item',
      description: 'Create or update a synonym set item with the given id',
      operationId: 'upsertSynonymSetItem',
      responses: {
        '200': {
          description: 'Synonym item successfully created/updated',
          content: { 'application/json': { schema: resolver(SynonymItemSchemaSchema) } },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', type({ synonymSetName: 'string', itemId: 'string' })),
    validator('json', SynonymItemUpsertSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/synonym_sets/:synonymSetName/items/:itemId',
    describeRoute({
      tags: ['synonyms'],
      summary: 'Delete a synonym set item',
      description: 'Delete a specific synonym item by its id',
      operationId: 'deleteSynonymSetItem',
      responses: {
        '200': {
          description: 'Synonym item successfully deleted',
          content: { 'application/json': { schema: resolver(SynonymItemDeleteSchemaSchema) } },
        },
        '404': {
          description: 'Synonym item not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', type({ synonymSetName: 'string', itemId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
