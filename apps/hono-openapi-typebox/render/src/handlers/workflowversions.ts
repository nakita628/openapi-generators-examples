import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WorkflowVersionWithCursorSchema,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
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

export const workflowversionsHandler = new Hono()
  .get(
    '/workflowversions',
    describeRoute({
      summary: 'List workflow versions',
      description: 'List known versions of the workflow service with the provided ID.',
      tags: ['Workflows'],
      operationId: 'listWorkflowVersions',
      responses: {
        '200': {
          description: 'List of workflow versions',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WorkflowVersionWithCursorSchema))),
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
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
          ownerId: Type.Optional(Type.Array(Type.String())),
          workflowID: Type.Optional(Type.Array(Type.String())),
          workflowVersionId: Type.Optional(Type.Array(Type.String())),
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
    '/workflowversions',
    describeRoute({
      summary: 'Deploy a workflow version',
      description: 'Creates and deploys a new version of a workflow.',
      tags: ['Workflows'],
      operationId: 'createWorkflowVersion',
      responses: {
        '202': { description: 'Workflow version created' },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ workflowId: Type.String(), commit: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflowversions/:workflowVersionId',
    describeRoute({
      summary: 'Retrieve workflow version',
      description: 'Retrieve the specific workflow service version with the provided ID.',
      tags: ['Workflows'],
      operationId: 'getWorkflowVersion',
      responses: {
        '200': {
          description: 'Workflow version details',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String(),
                    workflowId: Type.String(),
                    name: Type.String(),
                    createdAt: Type.String({ format: 'date-time' }),
                    status: Type.Union([
                      Type.Literal('created'),
                      Type.Literal('building'),
                      Type.Literal('registering'),
                      Type.Literal('build_failed'),
                      Type.Literal('registration_failed'),
                      Type.Literal('ready'),
                    ]),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workflowVersionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
