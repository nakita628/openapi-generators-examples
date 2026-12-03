import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddUpdateEnvVarInputSchema,
  EnvVarSchema,
  EnvGroupPOSTInputSchema,
  EnvGroupPATCHInputSchema,
  EnvGroupSchema,
  EnvGroupMetaSchema,
  SecretFileSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _404NotFoundResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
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

export const envGroupsHandler = new Hono()
  .get(
    '/env-groups',
    describeRoute({
      operationId: 'list-env-groups',
      tags: ['Environment Groups'],
      summary: 'List environment groups',
      description:
        'List environment groups matching the provided filters. If no filters are provided, all environment groups are returned.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EnvGroupMetaSchema))),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.Array(Type.String())),
          createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
          createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
          updatedBefore: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
          ownerId: Type.Optional(Type.Array(Type.String())),
          environmentId: Type.Optional(Type.Array(Type.String())),
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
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
    '/env-groups',
    describeRoute({
      operationId: 'create-env-group',
      tags: ['Environment Groups'],
      summary: 'Create environment group',
      description: 'Create a new environment group.\n',
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EnvGroupSchema)) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('json', toStandardSchemaV1(EnvGroupPOSTInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/env-groups/:envGroupId',
    describeRoute({
      operationId: 'retrieve-env-group',
      tags: ['Environment Groups'],
      summary: 'Retrieve environment group',
      description: 'Retrieve an environment group by ID.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EnvGroupSchema)) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ envGroupId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId',
    describeRoute({
      operationId: 'delete-env-group',
      tags: ['Environment Groups'],
      summary: 'Delete environment group',
      description:
        'Delete the environment group with the provided ID, including all environment variables and secret files it contains.',
      responses: {
        '204': { description: 'environment group deleted' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ envGroupId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/env-groups/:envGroupId',
    describeRoute({
      operationId: 'update-env-group',
      tags: ['Environment Groups'],
      summary: 'Update environment group',
      description: 'Update the attributes of an environment group.',
      responses: {
        '200': {
          description: 'Updated',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EnvGroupSchema)) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ envGroupId: Type.String() }))),
    validator('json', toStandardSchemaV1(EnvGroupPATCHInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/env-groups/:envGroupId/services/:serviceId',
    describeRoute({
      operationId: 'link-service-to-env-group',
      tags: ['Environment Groups'],
      summary: 'Link service',
      description:
        'Link a particular service to a particular environment group.\n\nThe linked service will have access to the environment variables and secret files in the group.\n',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EnvGroupSchema)) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ envGroupId: Type.String(), serviceId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId/services/:serviceId',
    describeRoute({
      operationId: 'unlink-service-from-env-group',
      tags: ['Environment Groups'],
      summary: 'Unlink service',
      description:
        'Unlink a particular service from a particular environment group.\n\nThe service will lose access to the environment variables and secret files in the group.\n',
      responses: {
        '204': { description: 'service unlinked from environment group' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ envGroupId: Type.String(), serviceId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    describeRoute({
      operationId: 'retrieve-env-group-env-var',
      tags: ['Environment Groups'],
      summary: 'Retrieve environment variable',
      description:
        'Retrieve a particular environment variable in a particular environment group.\n',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EnvVarSchema)) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ envGroupId: Type.String(), envVarKey: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    describeRoute({
      operationId: 'update-env-group-env-var',
      tags: ['Environment Groups'],
      summary: 'Add or update environment variable',
      description:
        'Add or update a particular environment variable in a particular environment group.\n',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EnvGroupSchema)) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ envGroupId: Type.String(), envVarKey: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(AddUpdateEnvVarInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    describeRoute({
      operationId: 'delete-env-group-env-var',
      tags: ['Environment Groups'],
      summary: 'Remove environment variable',
      description:
        'Remove a particular environment variable from a particular environment group.\n',
      responses: {
        '204': { description: 'environment variable removed from environment group' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ envGroupId: Type.String(), envVarKey: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    describeRoute({
      operationId: 'retrieve-env-group-secret-file',
      tags: ['Environment Groups'],
      summary: 'Retrieve secret file',
      description: 'Retrieve a particular secret file in a particular environment group.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SecretFileSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ envGroupId: Type.String(), envVarKey: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    describeRoute({
      operationId: 'update-env-group-secret-file',
      tags: ['Environment Groups'],
      summary: 'Add or update secret file',
      description: 'Add or update a particular secret file in an particular environment group.\n',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EnvGroupSchema)) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ envGroupId: Type.String(), envVarKey: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ content: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    describeRoute({
      operationId: 'delete-env-group-secret-file',
      tags: ['Environment Groups'],
      summary: 'Remove secret file',
      description: 'Remove a particular secret file from a particular environment group.\n',
      responses: {
        '204': { description: 'secret file removed from environment group' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ envGroupId: Type.String(), envVarKey: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
