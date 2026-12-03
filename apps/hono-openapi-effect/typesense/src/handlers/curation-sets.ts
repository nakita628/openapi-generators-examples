import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CurationSetSchemaSchema))),
            },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CurationSetSchemaSchema)),
            },
          },
        },
        '404': {
          description: 'Curation set not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ curationSetName: Schema.String })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CurationSetSchemaSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ curationSetName: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CurationSetCreateSchemaSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CurationSetDeleteSchemaSchema)),
            },
          },
        },
        '404': {
          description: 'Curation set not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ curationSetName: Schema.String })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CurationItemSchemaSchema))),
            },
          },
        },
        '404': {
          description: 'Curation set not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ curationSetName: Schema.String })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CurationItemSchemaSchema)),
            },
          },
        },
        '404': {
          description: 'Curation item not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ curationSetName: Schema.String, itemId: Schema.String }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CurationItemSchemaSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ curationSetName: Schema.String, itemId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CurationItemCreateSchemaSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CurationItemDeleteSchemaSchema)),
            },
          },
        },
        '404': {
          description: 'Curation item not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ curationSetName: Schema.String, itemId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
