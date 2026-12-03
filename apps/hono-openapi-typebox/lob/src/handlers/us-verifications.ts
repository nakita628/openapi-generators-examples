import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UsVerificationsWritableSchema,
  UsVerificationsErrorResponse,
  UsVerificationsResponse,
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

export const usVerificationsHandler = new Hono().post(
  '/us_verifications',
  describeRoute({
    operationId: 'us_verification',
    summary: 'Single Verify',
    description:
      'Verify a US or US territory address _with a live API key_. The address can be in components (e.g. `primary_line` is "210 King Street", `zip_code` is "94107") or as a single string (e.g. "210 King Street 94107"), but not as both. Requests using a test API key validate required fields but return empty values unless specific `primary_line` values are provided. See the [US Verifications Test Environment](#section/US-Verifications-Test-Env) for details.',
    tags: ['US Verifications'],
    responses: { '200': UsVerificationsResponse, default: UsVerificationsErrorResponse },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        case: Type.Optional(
          Type.Union([Type.Literal('upper'), Type.Literal('proper')], { default: 'upper' }),
        ),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UsVerificationsWritableSchema)),
  validator('form', toStandardSchemaV1(UsVerificationsWritableSchema)),
  (c) => { throw new Error('Not implemented') },
)
