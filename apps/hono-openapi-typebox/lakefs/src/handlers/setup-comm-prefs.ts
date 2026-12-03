import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  CommPrefsInputSchema,
  ServerErrorResponse,
  BadRequestResponse,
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

export const setupCommPrefsHandler = new Hono().post(
  '/setup_comm_prefs',
  describeRoute({
    tags: ['internal'],
    operationId: 'setupCommPrefs',
    summary: 'setup communications preferences',
    security: [],
    responses: {
      '200': { description: 'communication preferences saved successfully' },
      '400': BadRequestResponse,
      '409': {
        description: 'setup was already completed',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
      },
      '412': {
        description: 'wrong setup state for this operation',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
      },
      '429': { description: 'too many requests' },
      default: ServerErrorResponse,
    },
  }),
  validator('json', toStandardSchemaV1(CommPrefsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
