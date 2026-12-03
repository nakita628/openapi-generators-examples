import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProjectWithCursorSchema,
  ProjectSchema,
  ProjectPOSTInputSchema,
  ProjectPATCHInputSchema,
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

export const projectsHandler = new Hono()
  .get(
    '/projects',
    describeRoute({
      tags: ['Projects & Environments'],
      summary: 'List projects',
      description:
        'List projects matching the provided filters. If no filters are provided, all projects are returned.\n',
      operationId: 'list-projects',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ProjectWithCursorSchema))),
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
    '/projects',
    describeRoute({
      tags: ['Projects & Environments'],
      summary: 'Create project',
      description: 'Create a new project.\n',
      operationId: 'create-project',
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProjectSchema)) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ProjectPOSTInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId',
    describeRoute({
      tags: ['Projects & Environments'],
      summary: 'Retrieve Project',
      description: 'Retrieve the project with the provided ID.\n',
      operationId: 'retrieve-project',
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProjectSchema)) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId',
    describeRoute({
      tags: ['Projects & Environments'],
      summary: 'Delete project',
      description:
        "Delete the project with the provided ID.\n\nRequires _all_ of the project's environments to be empty (i.e., they must contain no services or other resources). Otherwise, deletion fails with a `409` response.\n\nTo delete a non-empty project, do one of the following:\n- First move or delete all contained services and other resources.\n- Delete the project in the [Render Dashboard](https://dashboard.render.com).\n",
      operationId: 'delete-project',
      responses: {
        '204': { description: 'Project deleted' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:projectId',
    describeRoute({
      tags: ['Projects & Environments'],
      summary: 'Update project',
      description:
        'Update the details of a project.\n\nTo update the details of a particular _environment_ in the project, instead use the [Update environment](https://api-docs.render.com/reference/update-environment) endpoint.\n',
      operationId: 'update-project',
      responses: {
        '200': {
          description: 'Updated',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProjectSchema)) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('json', toStandardSchemaV1(ProjectPATCHInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
