import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BlueprintFileSchema,
  BlueprintImportResultSchema,
  BlueprintInstanceSchema,
  BlueprintInstanceRequestSchema,
  BlueprintUploadRequestSchema,
  PaginatedBlueprintInstanceListSchema,
  PatchedBlueprintInstanceRequestSchema,
  UsedBySchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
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

export const managedHandler = new Hono()
  .get(
    '/managed/blueprints/',
    describeRoute({
      operationId: 'managed_blueprints_list',
      description: 'Blueprint instances',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedBlueprintInstanceListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          path: Type.Optional(Type.String()),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed/blueprints/',
    describeRoute({
      operationId: 'managed_blueprints_create',
      description: 'Blueprint instances',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BlueprintInstanceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(BlueprintInstanceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/managed/blueprints/:instance_uuid/',
    describeRoute({
      operationId: 'managed_blueprints_retrieve',
      description: 'Blueprint instances',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BlueprintInstanceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ instance_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/managed/blueprints/:instance_uuid/',
    describeRoute({
      operationId: 'managed_blueprints_update',
      description: 'Blueprint instances',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BlueprintInstanceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ instance_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(BlueprintInstanceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/managed/blueprints/:instance_uuid/',
    describeRoute({
      operationId: 'managed_blueprints_destroy',
      description: 'Blueprint instances',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ instance_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/managed/blueprints/:instance_uuid/',
    describeRoute({
      operationId: 'managed_blueprints_partial_update',
      description: 'Blueprint instances',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BlueprintInstanceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ instance_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchedBlueprintInstanceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed/blueprints/:instance_uuid/apply/',
    describeRoute({
      operationId: 'managed_blueprints_apply_create',
      description: 'Apply a blueprint',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BlueprintInstanceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ instance_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/managed/blueprints/:instance_uuid/used_by/',
    describeRoute({
      operationId: 'managed_blueprints_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ instance_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/managed/blueprints/available/',
    describeRoute({
      operationId: 'managed_blueprints_available_list',
      description: 'Get blueprints',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BlueprintFileSchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed/blueprints/import/',
    describeRoute({
      operationId: 'managed_blueprints_import_create',
      description:
        'Import blueprint from .yaml file and apply it once, without creating an instance',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlueprintImportResultSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('form', toStandardSchemaV1(BlueprintUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed/blueprints/validate/',
    describeRoute({
      operationId: 'managed_blueprints_validate_create',
      description: 'Validate blueprint from .yaml file and return any errors',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlueprintImportResultSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('form', toStandardSchemaV1(BlueprintUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
