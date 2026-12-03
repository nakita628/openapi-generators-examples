import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IdentityValidationWritableSchema,
  IdentityValidationErrorResponse,
  IdentityValidationResponse,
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

export const identityValidationHandler = new Hono().post(
  '/identity_validation',
  describeRoute({
    operationId: 'identity_validation',
    summary: 'Identity Validation',
    description: 'Validates whether a given name is associated with an address.',
    tags: ['Identity Validation'],
    responses: { '200': IdentityValidationResponse, default: IdentityValidationErrorResponse },
  }),
  validator('json', toStandardSchemaV1(IdentityValidationWritableSchema)),
  validator('form', toStandardSchemaV1(IdentityValidationWritableSchema)),
  (c) => { throw new Error('Not implemented') },
)
