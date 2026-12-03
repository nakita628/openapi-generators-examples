import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CustomFieldSchema,
  ErrorSchema,
  ResourceIdSchema,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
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

export const customFieldsHandler = new Hono()
  .get(
    '/custom-fields/:resource',
    describeRoute({
      description: 'Retrieve a schema of Custom Fields for the given resource type.\n',
      operationId: 'GetCustomFieldCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(CustomFieldSchema, { description: 'The list of custom fields.' }),
                ),
              ),
            },
          },
          description: 'A schema of Custom Fields was retrieved successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      summary: 'Retrieve Custom Fields',
      tags: ['Custom Fields'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          resource: Type.Union([
            Type.Literal('customers'),
            Type.Literal('payment-instruments'),
            Type.Literal('subscriptions'),
            Type.Literal('transactions'),
            Type.Literal('websites'),
            Type.Literal('products'),
            Type.Literal('plans'),
            Type.Literal('bump-offers'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom-fields/:resource/:name',
    describeRoute({
      description: 'Retrieve a schema of the given Custom Field for the given resource type.\n',
      operationId: 'GetCustomField',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomFieldSchema)) },
          },
          description: 'A schema of the Custom Field was retrieved successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a Custom Field',
      tags: ['Custom Fields'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          resource: Type.Union([
            Type.Literal('customers'),
            Type.Literal('payment-instruments'),
            Type.Literal('subscriptions'),
            Type.Literal('transactions'),
            Type.Literal('websites'),
            Type.Literal('products'),
            Type.Literal('plans'),
            Type.Literal('bump-offers'),
          ]),
          name: Type.String({ pattern: '^[\\w-]+$', maxLength: 60 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom-fields/:resource/:name',
    describeRoute({
      description:
        'Create or alter a schema of the given Custom Field for the given resource. type.\n',
      operationId: 'PutCustomField',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomFieldSchema)) },
          },
          description: 'The Custom Field was updated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomFieldSchema)) },
          },
          description: 'The Custom Fields was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '409': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description:
            'The schema is in use: remove all the associated data in order to remove or alter the schema.\n',
        },
        '422': ValidationErrorResponse,
      },
      summary: 'Create or alter a Custom Field',
      tags: ['Custom Fields'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          resource: Type.Union([
            Type.Literal('customers'),
            Type.Literal('payment-instruments'),
            Type.Literal('subscriptions'),
            Type.Literal('transactions'),
            Type.Literal('websites'),
            Type.Literal('products'),
            Type.Literal('plans'),
            Type.Literal('bump-offers'),
          ]),
          name: Type.String({ pattern: '^[\\w-]+$', maxLength: 60 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    validator('json', toStandardSchemaV1(CustomFieldSchema)),
    (c) => { throw new Error('Not implemented') },
  )
