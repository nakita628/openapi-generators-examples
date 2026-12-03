import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { RelationsSchema, NotFoundErrorResponse, UnauthorizedErrorResponse } from '../components'

export const relationsHandler = new Hono()
  .get(
    '/relations',
    describeRoute({
      summary: 'List Relations',
      description: 'List the relations.',
      operationId: 'getRelations',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(RelationsSchema)) }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Relations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relations',
    describeRoute({
      summary: 'Create a Relation',
      description: 'Create a new relation.',
      operationId: 'createRelation',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RelationsSchema) }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Relations'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_many: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Collection that has the field that holds the foreign key.',
              jsonSchemaExamples: ['articles'],
            }),
          ),
          collection_one: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Collection on the _one_ side of the relationship.',
              jsonSchemaExamples: ['authors'],
            }),
          ),
          field_many: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Foreign key. Field that holds the primary key of the related collection.',
              jsonSchemaExamples: ['author'],
            }),
          ),
          field_one: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Alias column that serves as the _one_ side of the relationship.',
              jsonSchemaExamples: ['books'],
            }),
          ),
          junction_field: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Field on the junction table that holds the primary key of the related collection.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relations/:id',
    describeRoute({
      summary: 'Retrieve a Relation',
      description: 'Retrieve a single relation by unique identifier.',
      operationId: 'getRelation',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RelationsSchema) }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Relations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/relations/:id',
    describeRoute({
      summary: 'Delete a Relation',
      description: 'Delete an existing relation.',
      operationId: 'deleteRelation',
      responses: {
        '200': { description: 'Successful request' },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Relations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/relations/:id',
    describeRoute({
      summary: 'Update a Relation',
      description: 'Update an existing relation',
      operationId: 'updateRelation',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(RelationsSchema) }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Relations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_many: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Collection that has the field that holds the foreign key.',
            }),
          ),
          collection_one: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Collection on the _one_ side of the relationship.',
            }),
          ),
          field_many: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Foreign key. Field that holds the primary key of the related collection.',
            }),
          ),
          field_one: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Alias column that serves as the _one_ side of the relationship.',
              jsonSchemaExamples: ['books'],
            }),
          ),
          junction_field: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Field on the junction table that holds the primary key of the related collection.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
