import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  RegisteredModelInfoSchema,
  ModelVersionInfoSchema,
  CreateRegisteredModelSchema,
  UpdateRegisteredModelSchema,
  ListRegisteredModelsResponseSchema,
  CreateModelVersionSchema,
  UpdateModelVersionSchema,
  ListModelVersionsResponseSchema,
  FinalizeModelVersionSchema,
} from '../components'

export const modelsHandler = new Hono()
  .get(
    '/models',
    describeRoute({
      tags: ['RegisteredModels'],
      operationId: 'listRegisteredModels',
      summary: 'List models',
      description:
        'Gets a paginated list of all available models either under the specified parent catalog and schema, or all models stored in UC.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      responses: {
        '200': {
          description: 'The models list was successfully retrieved.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListRegisteredModelsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_name: Schema.optionalKey(Schema.String),
          schema_name: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(50)),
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
    '/models',
    describeRoute({
      operationId: 'createRegisteredModel',
      summary:
        'Create a model.\nWARNING: This API is experimental and will change in future versions.\n',
      tags: ['RegisteredModels'],
      description:
        'Creates a new model instance.\nWARNING: This API is experimental and will change in future versions.\n',
      responses: {
        '200': {
          description: 'The new registered model was successfully created.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegisteredModelInfoSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateRegisteredModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:full_name',
    describeRoute({
      tags: ['RegisteredModels'],
      operationId: 'getRegisteredModel',
      summary: 'Get a specified registered model',
      description: 'Gets a fully specified registered model.\n',
      responses: {
        '200': {
          description: 'The registered model was successfully retrieved.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegisteredModelInfoSchema)),
            },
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
    '/models/:full_name',
    describeRoute({
      tags: ['RegisteredModels'],
      operationId: 'deleteRegisteredModel',
      summary: 'Delete a specified registered model.',
      description:
        'Deletes a fully specified registered model. All versions of the model must have already been deleted.\n',
      responses: {
        '200': {
          description: 'The registered model was successfully deleted.',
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
    '/models/:full_name',
    describeRoute({
      tags: ['RegisteredModels'],
      operationId: 'updateRegisteredModel',
      summary: 'Update a registered model',
      description: 'Updates the specified registered model.\n',
      responses: {
        '200': {
          description: 'The registered model was successfully updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegisteredModelInfoSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateRegisteredModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/versions',
    describeRoute({
      operationId: 'createModelVersion',
      summary: 'Create a model version.\n',
      tags: ['ModelVersions'],
      description: 'Creates a new model version instance.\n',
      responses: {
        '200': {
          description: 'The new model version was successfully created.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ModelVersionInfoSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateModelVersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:full_name/versions',
    describeRoute({
      tags: ['ModelVersions'],
      operationId: 'listModelVersions',
      summary: 'List model versions of the specified registered model.',
      description:
        'Gets the paginated list of all available model versions under the specified registered model.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      responses: {
        '200': {
          description: 'The model versions list was successfully retrieved.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListModelVersionsResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(50)),
          ),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:full_name/versions/:version',
    describeRoute({
      tags: ['ModelVersions'],
      operationId: 'getModelVersion',
      summary: 'Get a model version',
      description: 'Gets a specific model version for a specific model.\n',
      responses: {
        '200': {
          description: 'The model version was successfully retrieved.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ModelVersionInfoSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_name: Schema.String,
          version: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:full_name/versions/:version',
    describeRoute({
      tags: ['ModelVersions'],
      operationId: 'deleteModelVersion',
      summary: 'Delete a model version',
      description: 'Deletes the specified model version.\n',
      responses: {
        '200': {
          description: 'The model version was successfully deleted.',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_name: Schema.String,
          version: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:full_name/versions/:version',
    describeRoute({
      tags: ['ModelVersions'],
      operationId: 'updateModelVersion',
      summary: 'Update a model version',
      description: 'Updates the specified model version.\n',
      responses: {
        '200': {
          description: 'The model version was successfully updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ModelVersionInfoSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_name: Schema.String,
          version: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateModelVersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:full_name/versions/:version/finalize',
    describeRoute({
      tags: ['ModelVersions'],
      operationId: 'finalizeModelVersion',
      summary: 'Finalize a model version',
      description: 'Finalizes the status of the specified model version.\n',
      responses: {
        '200': {
          description: 'The model version was successfully finalized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ModelVersionInfoSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_name: Schema.String,
          version: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FinalizeModelVersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
