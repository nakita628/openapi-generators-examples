import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EnvironmentPOSTInputSchema,
  EnvironmentResourcesPOSTInputSchema,
  EnvironmentPATCHInputSchema,
  EnvironmentSchema,
  EnvironmentWithCursorSchema,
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

export const environmentsHandler = new Hono()
  .get(
    '/environments',
    describeRoute({
      tags: ['Projects & Environments'],
      summary: 'List environments',
      description:
        "List a particular project's environments matching the provided filters. If no filters are provided, all environments are returned.\n",
      operationId: 'list-environments',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EnvironmentWithCursorSchema))),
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
          projectId: Type.Array(Type.String()),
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
    '/environments',
    describeRoute({
      tags: ['Projects & Environments'],
      summary: 'Create environment',
      description: 'Create a new environment belonging to the project with the provided ID.\n',
      operationId: 'create-environment',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EnvironmentSchema)) },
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
    validator('json', toStandardSchemaV1(EnvironmentPOSTInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environmentId',
    describeRoute({
      tags: ['Projects & Environments'],
      summary: 'Retrieve environment',
      description: 'Retrieve the environment with the provided ID.',
      operationId: 'retrieve-environment',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EnvironmentSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ environmentId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environmentId',
    describeRoute({
      tags: ['Projects & Environments'],
      summary: 'Delete environment',
      description:
        'Delete the environment with the provided ID.\n\nRequires the environment to be empty (i.e., it must contain no services or other resources). Otherwise, deletion fails with a `409` response.\n\nTo delete a non-empty environment, do one of the following:\n- First move or delete all contained services and other resources.\n- Delete the environment in the [Render Dashboard](https://dashboard.render.com).\n',
      operationId: 'delete-environment',
      responses: {
        '204': { description: 'Environment deleted' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ environmentId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/environments/:environmentId',
    describeRoute({
      tags: ['Projects & Environments'],
      summary: 'Update environment',
      description: 'Update the details of the environment with the provided ID.',
      operationId: 'update-environment',
      responses: {
        '200': {
          description: 'Updated',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EnvironmentSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ environmentId: Type.String() }))),
    validator('json', toStandardSchemaV1(EnvironmentPATCHInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environments/:environmentId/resources',
    describeRoute({
      description: 'Add resources to the environment with the provided ID.\n',
      tags: ['Projects & Environments'],
      summary: 'Add resources to environment',
      operationId: 'add-resources-to-environment',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EnvironmentSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ environmentId: Type.String() }))),
    validator('json', toStandardSchemaV1(EnvironmentResourcesPOSTInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environmentId/resources',
    describeRoute({
      description: 'Remove resources from the environment with the provided ID.\n',
      tags: ['Projects & Environments'],
      operationId: 'remove-resources-from-environment',
      summary: 'Remove resources from environment',
      responses: {
        '204': { description: 'Resources removed from environment' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ environmentId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          resourceIds: Type.Array(
            Type.String({
              description:
                'The ID of an env group, a service, a Postgres database, or a Redis instance',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
