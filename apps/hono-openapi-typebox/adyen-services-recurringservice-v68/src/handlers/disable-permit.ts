import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DisablePermitRequestSchema,
  DisablePermitResultSchema,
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

export const disablePermitHandler = new Hono().post(
  '/disablePermit',
  describeRoute({
    tags: ['General'],
    summary: 'Disable an existing permit.',
    description: 'Disable a permit that was previously linked to a recurringDetailReference.',
    operationId: 'post-disablePermit',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DisablePermitResultSchema)) },
        },
      },
      '400': {
        description: 'Bad Request - a problem reading or understanding the request.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
      },
      '403': {
        description: 'Forbidden - insufficient permissions to process the request.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
      },
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
      },
    },
    deprecated: true,
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
  }),
  validator('json', toStandardSchemaV1(DisablePermitRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
