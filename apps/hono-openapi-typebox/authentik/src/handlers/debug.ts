import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ServerLogRequestSchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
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

export const debugHandler = new Hono().post(
  '/debug/log/',
  describeRoute({
    operationId: 'debug_log_create',
    description:
      "Debug-only endpoint to allow frontend to log messages, usable\nwhen browser develooper-tools aren't available.\n\nNever available in production.",
    tags: ['debug'],
    security: [{ authentik: [] }, {}],
    responses: {
      '201': { description: 'No response body' },
      '400': ValidationErrorResponseResponse,
      '403': GenericErrorResponseResponse,
    },
  }),
  validator('json', toStandardSchemaV1(ServerLogRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
