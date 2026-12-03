import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ApiResponseSchema,
  CurationItemCreateSchemaSchema,
  CurationItemSchemaSchema,
  CurationSetCreateSchemaSchema,
  CurationSetSchemaSchema,
  CurationSetDeleteSchemaSchema,
  CurationItemDeleteSchemaSchema,
} from '../components'

export const curationSetsHandler = new Hono()
  .get(
    '/curation_sets',
    describeRoute({
      tags: ['curation_sets'],
      summary: 'List all curation sets',
      description: 'Retrieve all curation sets',
      operationId: 'retrieveCurationSets',
      responses: {
        '200': {
          description: 'List of all curation sets',
          content: {
            'application/json': { schema: resolver(type(CurationSetSchemaSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curation_sets/:curationSetName',
    describeRoute({
      tags: ['curation_sets'],
      summary: 'Retrieve a curation set',
      description: 'Retrieve a specific curation set by its name',
      operationId: 'retrieveCurationSet',
      responses: {
        '200': {
          description: 'Curation set fetched',
          content: { 'application/json': { schema: resolver(CurationSetSchemaSchema) } },
        },
        '404': {
          description: 'Curation set not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', type({ curationSetName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/curation_sets/:curationSetName',
    describeRoute({
      tags: ['curation_sets'],
      summary: 'Create or update a curation set',
      description: 'Create or update a curation set with the given name',
      operationId: 'upsertCurationSet',
      responses: {
        '200': {
          description: 'Curation set successfully created/updated',
          content: { 'application/json': { schema: resolver(CurationSetSchemaSchema) } },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', type({ curationSetName: 'string' })),
    validator('json', CurationSetCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/curation_sets/:curationSetName',
    describeRoute({
      tags: ['curation_sets'],
      summary: 'Delete a curation set',
      description: 'Delete a specific curation set by its name',
      operationId: 'deleteCurationSet',
      responses: {
        '200': {
          description: 'Curation set successfully deleted',
          content: { 'application/json': { schema: resolver(CurationSetDeleteSchemaSchema) } },
        },
        '404': {
          description: 'Curation set not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', type({ curationSetName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curation_sets/:curationSetName/items',
    describeRoute({
      tags: ['curation_sets'],
      summary: 'List items in a curation set',
      description: 'Retrieve all curation items in a set',
      operationId: 'retrieveCurationSetItems',
      responses: {
        '200': {
          description: 'List of curation items',
          content: {
            'application/json': { schema: resolver(type(CurationItemSchemaSchema).array()) },
          },
        },
        '404': {
          description: 'Curation set not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', type({ curationSetName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curation_sets/:curationSetName/items/:itemId',
    describeRoute({
      tags: ['curation_sets'],
      summary: 'Retrieve a curation set item',
      description: 'Retrieve a specific curation item by its id',
      operationId: 'retrieveCurationSetItem',
      responses: {
        '200': {
          description: 'Curation item fetched',
          content: { 'application/json': { schema: resolver(CurationItemSchemaSchema) } },
        },
        '404': {
          description: 'Curation item not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', type({ curationSetName: 'string', itemId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/curation_sets/:curationSetName/items/:itemId',
    describeRoute({
      tags: ['curation_sets'],
      summary: 'Create or update a curation set item',
      description: 'Create or update a curation set item with the given id',
      operationId: 'upsertCurationSetItem',
      responses: {
        '200': {
          description: 'Curation item successfully created/updated',
          content: { 'application/json': { schema: resolver(CurationItemSchemaSchema) } },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', type({ curationSetName: 'string', itemId: 'string' })),
    validator('json', CurationItemCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/curation_sets/:curationSetName/items/:itemId',
    describeRoute({
      tags: ['curation_sets'],
      summary: 'Delete a curation set item',
      description: 'Delete a specific curation item by its id',
      operationId: 'deleteCurationSetItem',
      responses: {
        '200': {
          description: 'Curation item successfully deleted',
          content: { 'application/json': { schema: resolver(CurationItemDeleteSchemaSchema) } },
        },
        '404': {
          description: 'Curation item not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', type({ curationSetName: 'string', itemId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
