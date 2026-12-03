import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateASupplementalDocumentForAnEntityParametersSchema,
  CreateAnEntityParametersSchema,
  EntitySchema,
  EntityListSchema,
  ErrorSchema,
} from '../components'

export const entitiesHandler = new Hono()
  .get(
    '/entities',
    describeRoute({
      operationId: 'list_entities',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EntityListSchema) } },
          description: 'Entity List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Entities',
    }),
    validator(
      'query',
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities',
    describeRoute({
      operationId: 'create_an_entity',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EntitySchema) } },
          description: 'Entity',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create an Entity',
    }),
    validator('json', CreateAnEntityParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/:entity_id',
    describeRoute({
      operationId: 'retrieve_an_entity',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EntitySchema) } },
          description: 'Entity',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Entity',
    }),
    validator(
      'param',
      type({ entity_id: type('string').describe('The identifier of the Entity to retrieve.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities/:entity_id/supplemental_documents',
    describeRoute({
      operationId: 'create_a_supplemental_document_for_an_entity',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EntitySchema) } },
          description: 'Entity',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create a supplemental document for an Entity',
    }),
    validator(
      'param',
      type({ entity_id: type('string').describe('The identifier of the Entity to retrieve.') }),
    ),
    validator('json', CreateASupplementalDocumentForAnEntityParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
