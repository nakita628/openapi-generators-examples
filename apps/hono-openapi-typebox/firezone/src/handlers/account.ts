import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProblemDetailsSchema, AccountResponseSchema } from '../components'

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

export const accountHandler = new Hono().get(
  '/account',
  describeRoute({
    operationId: 'PortalAPI.AccountController.show',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccountResponseSchema)) },
        },
        description: 'AccountResponse',
      },
      '400': {
        content: {
          'application/problem+json': {
            example: {
              detail: 'The request could not be processed.',
              status: 400,
              title: 'Bad Request',
              type: 'about:blank',
            },
            schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
          },
        },
        description: 'Bad Request',
      },
      '401': {
        content: {
          'application/problem+json': {
            example: {
              detail: 'Authentication credentials were missing or invalid.',
              status: 401,
              title: 'Unauthorized',
              type: 'about:blank',
            },
            schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
          },
        },
        description: 'Unauthorized',
      },
      '403': {
        content: {
          'application/problem+json': {
            example: {
              detail: 'You do not have permission to perform this action.',
              status: 403,
              title: 'Forbidden',
              type: 'about:blank',
            },
            schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
          },
        },
        description: 'Forbidden',
      },
      '429': {
        content: {
          'application/problem+json': {
            example: {
              detail:
                'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
              status: 429,
              title: 'Too Many Requests',
              type: 'about:blank',
            },
            schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
          },
        },
        description: 'Too Many Requests',
      },
    },
    summary: 'Show Account',
    tags: ['Account'],
  }),
  (c) => { throw new Error('Not implemented') },
)
