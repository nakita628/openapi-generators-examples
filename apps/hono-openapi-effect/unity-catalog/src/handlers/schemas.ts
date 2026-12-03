import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  SchemaInfoSchema,
  CreateSchemaSchema,
  UpdateSchemaSchema,
  ListSchemasResponseSchema,
} from '../components'

export const schemasHandler = new Hono()
  .get(
    '/schemas',
    describeRoute({
      tags: ['Schemas'],
      operationId: 'listSchemas',
      summary: 'List schemas',
      description:
        'Gets an array of schemas for a catalog.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      responses: {
        '200': {
          description: 'The schemas list was successfully retrieved.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSchemasResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_name: Schema.String,
          max_results: Schema.optionalKey(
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
              .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(1000)),
          ),
          page_token: Schema.optionalKey(Schema.String),
          include_browse: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schemas',
    describeRoute({
      tags: ['Schemas'],
      operationId: 'createSchema',
      summary: 'Create a schema',
      description: 'Creates a new schema in the specified catalog.\n',
      responses: {
        '200': {
          description: 'The new schema was successfully created.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SchemaInfoSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schemas/:full_name',
    describeRoute({
      tags: ['Schemas'],
      operationId: 'getSchema',
      summary: 'Get a schema',
      description: 'Gets the specified schema for a catalog.\n',
      responses: {
        '200': {
          description: 'The schema was successfully retrieved.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SchemaInfoSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_browse: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schemas/:full_name',
    describeRoute({
      tags: ['Schemas'],
      operationId: 'deleteSchema',
      summary: 'Delete a schema',
      description: 'Deletes the specified schema from the parent catalog.\n',
      responses: {
        '200': {
          description: 'The schema was successfully deleted.',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schemas/:full_name',
    describeRoute({
      tags: ['Schemas'],
      operationId: 'updateSchema',
      summary: 'Update a schema',
      description: 'Updates the specified schema.\n',
      responses: {
        '200': {
          description: 'The schema was successfully updated.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SchemaInfoSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
