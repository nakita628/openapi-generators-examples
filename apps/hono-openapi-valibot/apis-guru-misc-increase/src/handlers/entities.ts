import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        }),
      ),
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
      v.object({
        entity_id: v.pipe(v.string(), v.description('The identifier of the Entity to retrieve.')),
      }),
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
      v.object({
        entity_id: v.pipe(v.string(), v.description('The identifier of the Entity to retrieve.')),
      }),
    ),
    validator('json', CreateASupplementalDocumentForAnEntityParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
