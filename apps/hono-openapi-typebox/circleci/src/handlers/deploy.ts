import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ComponentSchema,
  PaginatedComponentListSchema,
  PaginatedComponentVersionListSchema,
  EnvironmentSchema,
  PaginatedEnvironmentListSchema,
  _404EntityNotFoundResponse,
  _500InternalServerErrorResponse,
  _400UnexpectedRequestBodyResponse,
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

export const deployHandler = new Hono()
  .get(
    '/deploy/environments',
    describeRoute({
      operationId: 'listEnvironments',
      summary: 'List Environments',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nAllows listing environments for a given organization ID.',
      tags: ['Deploy'],
      responses: {
        '200': {
          description: 'Paginated environments list',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedEnvironmentListSchema)),
            },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'org-id': Type.String({ format: 'uuid' }),
          'page-size': Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          'page-token': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/environments/:environment_id',
    describeRoute({
      operationId: 'getEnvironment',
      summary: 'Get Environment',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nAllows getting an environment for a given environment ID.',
      tags: ['Deploy'],
      responses: {
        '200': {
          description: 'Environment',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EnvironmentSchema)) },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ environment_id: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/components',
    describeRoute({
      operationId: 'listComponents',
      summary: 'List Components',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nAllows for listing of components for a given organization ID.',
      tags: ['Deploy'],
      responses: {
        '200': {
          description: 'Paginated components list',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedComponentListSchema)),
            },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'org-id': Type.String({ format: 'uuid' }),
          'project-id': Type.Optional(Type.String({ format: 'uuid' })),
          'page-size': Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          'page-token': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/components/:component_id',
    describeRoute({
      operationId: 'getComponent',
      summary: 'Get Component',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet the details of a component by ID.',
      tags: ['Deploy'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ComponentSchema)) },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ component_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/components/:component_id/versions',
    describeRoute({
      operationId: 'listComponentVersions',
      summary: 'List Component Versions',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nList the versions for a component.',
      tags: ['Deploy'],
      responses: {
        '200': {
          description: 'Paginated component versions list',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedComponentVersionListSchema)),
            },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ component_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'environment-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
