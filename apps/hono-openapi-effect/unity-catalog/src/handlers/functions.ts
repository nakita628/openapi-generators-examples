import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreateFunctionRequestSchema,
  UpdateFunctionSchema,
  FunctionInfoSchema,
  ListFunctionsResponseSchema,
} from '../components'

export const functionsHandler = new Hono()
  .get(
    '/functions',
    describeRoute({
      tags: ['Functions'],
      operationId: 'listFunctions',
      summary: 'List functions',
      description:
        'List functions within the specified parent catalog and schema.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      responses: {
        '200': {
          description: 'The function list was successfully retrieved.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListFunctionsResponseSchema)),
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
          schema_name: Schema.String,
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
    '/functions',
    describeRoute({
      tags: ['Functions'],
      operationId: 'createFunction',
      summary:
        'Create a function.\nWARNING: This API is experimental and will change in future versions.\n',
      description:
        'Creates a new function instance.\nWARNING: This API is experimental and will change in future versions.\n',
      responses: {
        '200': {
          description: 'The new function was successfully created.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FunctionInfoSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateFunctionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:name',
    describeRoute({
      tags: ['Functions'],
      operationId: 'getFunction',
      summary: 'Get a function',
      description: 'Gets a function from within a parent catalog and schema.',
      responses: {
        '200': {
          description: 'The function was successfully retrieved.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FunctionInfoSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    '/functions/:name',
    describeRoute({
      tags: ['Functions'],
      operationId: 'deleteFunction',
      summary: 'Delete a function',
      description: 'Deletes the function that matches the supplied name.',
      responses: {
        '200': {
          description: 'The function was successfully deleted.',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/functions/:name',
    describeRoute({
      tags: ['Functions'],
      operationId: 'updateFunction',
      summary: 'Update a function owner',
      description: 'Transfers ownership of a function to an existing user.',
      responses: {
        '200': {
          description: 'The function owner was successfully updated.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FunctionInfoSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateFunctionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
