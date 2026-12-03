import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BatchCheckPermissionBodySchema,
  BatchCheckPermissionResultSchema,
  CheckPermissionResultSchema,
  ErrorGenericSchema,
  ExpandedPermissionTreeSchema,
  PostCheckPermissionBodySchema,
  PostCheckPermissionOrErrorBodySchema,
  RelationshipsSchema,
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

export const relationTuplesHandler = new Hono()
  .get(
    '/relation-tuples',
    describeRoute({
      description:
        'Get all relationships that match the query. Only the namespace field is required.',
      operationId: 'getRelationships',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RelationshipsSchema)) },
          },
          description: 'relationships',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Query relationships',
      tags: ['relationship'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
          namespace: Type.Optional(Type.String()),
          object: Type.Optional(Type.String()),
          relation: Type.Optional(Type.String()),
          subject_id: Type.Optional(Type.String()),
          'subject_set.namespace': Type.Optional(Type.String()),
          'subject_set.object': Type.Optional(Type.String()),
          'subject_set.relation': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relation-tuples/batch/check',
    describeRoute({
      description:
        'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
      operationId: 'batchCheckPermission',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchCheckPermissionResultSchema)),
            },
          },
          description: 'batchCheckPermissionResult',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Batch check permissions',
      tags: ['permission'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'max-depth': Type.Optional(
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
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BatchCheckPermissionBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation-tuples/check',
    describeRoute({
      description:
        'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
      operationId: 'checkPermissionOrError',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CheckPermissionResultSchema)),
            },
          },
          description: 'checkPermissionResult',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CheckPermissionResultSchema)),
            },
          },
          description: 'checkPermissionResult',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Check a permission',
      tags: ['permission'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.Optional(Type.String()),
          object: Type.Optional(Type.String()),
          relation: Type.Optional(Type.String()),
          subject_id: Type.Optional(Type.String()),
          'subject_set.namespace': Type.Optional(Type.String()),
          'subject_set.object': Type.Optional(Type.String()),
          'subject_set.relation': Type.Optional(Type.String()),
          'max-depth': Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relation-tuples/check',
    describeRoute({
      description:
        'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
      operationId: 'postCheckPermissionOrError',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CheckPermissionResultSchema)),
            },
          },
          description: 'checkPermissionResult',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CheckPermissionResultSchema)),
            },
          },
          description: 'checkPermissionResult',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Check a permission',
      tags: ['permission'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'max-depth': Type.Optional(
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
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PostCheckPermissionOrErrorBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation-tuples/check/openapi',
    describeRoute({
      description:
        'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
      operationId: 'checkPermission',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CheckPermissionResultSchema)),
            },
          },
          description: 'checkPermissionResult',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Check a permission',
      tags: ['permission'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.Optional(Type.String()),
          object: Type.Optional(Type.String()),
          relation: Type.Optional(Type.String()),
          subject_id: Type.Optional(Type.String()),
          'subject_set.namespace': Type.Optional(Type.String()),
          'subject_set.object': Type.Optional(Type.String()),
          'subject_set.relation': Type.Optional(Type.String()),
          'max-depth': Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relation-tuples/check/openapi',
    describeRoute({
      description:
        'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
      operationId: 'postCheckPermission',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CheckPermissionResultSchema)),
            },
          },
          description: 'checkPermissionResult',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Check a permission',
      tags: ['permission'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'max-depth': Type.Optional(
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
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PostCheckPermissionBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation-tuples/expand',
    describeRoute({
      description: 'Use this endpoint to expand a relationship tuple into permissions.',
      operationId: 'expandPermissions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ExpandedPermissionTreeSchema)),
            },
          },
          description: 'expandedPermissionTree',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Expand a Relationship into permissions.',
      tags: ['permission'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          object: Type.String(),
          relation: Type.String(),
          'max-depth': Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
