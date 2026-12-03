import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EntityListSchema)) },
          },
          description: 'Entity List',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'List Entities',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
              .annotate({
                description:
                  'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
              }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EntitySchema)) },
          },
          description: 'Entity',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Create an Entity',
    }),
    validator('json', Schema.toStandardSchemaV1(CreateAnEntityParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/:entity_id',
    describeRoute({
      operationId: 'retrieve_an_entity',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EntitySchema)) },
          },
          description: 'Entity',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Entity',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_id: Schema.String.annotate({
            description: 'The identifier of the Entity to retrieve.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities/:entity_id/supplemental_documents',
    describeRoute({
      operationId: 'create_a_supplemental_document_for_an_entity',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EntitySchema)) },
          },
          description: 'Entity',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Create a supplemental document for an Entity',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_id: Schema.String.annotate({
            description: 'The identifier of the Entity to retrieve.',
          }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(CreateASupplementalDocumentForAnEntityParametersSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
