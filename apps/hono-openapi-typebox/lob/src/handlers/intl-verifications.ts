import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IntlVerificationWritableSchema,
  IntlVerificationsErrorResponse,
  IntlVerificationsResponse,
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

export const intlVerificationsHandler = new Hono().post(
  '/intl_verifications',
  describeRoute({
    operationId: 'intl_verification',
    summary: 'Single Verify',
    description:
      'Verify an international (except US or US territories) address _with a live API key_. Requests to this endpoint with a test API key will return a dummy response based on the primary line you input.',
    tags: ['Intl Verifications'],
    responses: { '200': IntlVerificationsResponse, default: IntlVerificationsErrorResponse },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-lang-output': Type.Optional(Type.Union([Type.Literal('native'), Type.Literal('match')])),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(IntlVerificationWritableSchema)),
  validator('form', toStandardSchemaV1(IntlVerificationWritableSchema)),
  (c) => { throw new Error('Not implemented') },
)
