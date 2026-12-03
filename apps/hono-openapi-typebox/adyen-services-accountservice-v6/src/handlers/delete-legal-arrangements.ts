import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DeleteLegalArrangementRequestSchema,
  GenericResponseSchema,
  ServiceErrorSchema,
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

export const deleteLegalArrangementsHandler = new Hono().post(
  '/deleteLegalArrangements',
  describeRoute({
    tags: ['Verification'],
    summary: 'Delete legal arrangements',
    description:
      'Deletes legal arrangements and/or legal arrangement entities associated with an account holder.',
    operationId: 'post-deleteLegalArrangements',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              arrangements: {
                $ref: '#/components/examples/post-deleteLegalArrangements-arrangements-200',
              },
              entities: { $ref: '#/components/examples/post-deleteLegalArrangements-entities-200' },
            },
            schema: resolver(toStandardSchemaV1(GenericResponseSchema)),
          },
        },
        description: 'OK - the request has succeeded.',
      },
      '202': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GenericResponseSchema)) },
        },
        description:
          'Accepted - the request has been accepted for processing, but the processing has not been completed.',
      },
      '400': {
        content: {
          'application/json': {
            examples: {
              arrangements: {
                $ref: '#/components/examples/post-deleteLegalArrangements-arrangements-400',
              },
              entities: { $ref: '#/components/examples/post-deleteLegalArrangements-entities-400' },
              generic: { $ref: '#/components/examples/generic-400' },
            },
            schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
          },
        },
        description: 'Bad Request - a problem reading or understanding the request.',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unauthorized - authentication required.',
      },
      '403': {
        content: {
          'application/json': {
            examples: { generic: { $ref: '#/components/examples/generic-403' } },
            schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
          },
        },
        description: 'Forbidden - insufficient permissions to process the request.',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unprocessable Entity - a request validation error.',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Internal Server Error - the server could not process the request.',
      },
    },
  }),
  validator('json', toStandardSchemaV1(DeleteLegalArrangementRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
