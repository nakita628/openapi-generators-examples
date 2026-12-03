import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(ListRegisteredModelsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          catalog_name: Type.Optional(Type.String()),
          schema_name: Type.Optional(Type.String()),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
          include_browse: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(RegisteredModelInfoSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateRegisteredModelSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(RegisteredModelInfoSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ full_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_browse: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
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
    validator('param', toStandardSchemaV1(Type.Object({ full_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
            'application/json': { schema: resolver(toStandardSchemaV1(RegisteredModelInfoSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ full_name: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateRegisteredModelSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ModelVersionInfoSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateModelVersionSchema)),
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
              schema: resolver(toStandardSchemaV1(ListModelVersionsResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ full_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ModelVersionInfoSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          full_name: Type.String(),
          version: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
      toStandardSchemaV1(
        Type.Object({
          full_name: Type.String(),
          version: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ModelVersionInfoSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          full_name: Type.String(),
          version: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateModelVersionSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ModelVersionInfoSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          full_name: Type.String(),
          version: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FinalizeModelVersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
