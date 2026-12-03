import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DigitalWalletValidationSchema,
  ForbiddenResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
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

export const digitalWalletsHandler = new Hono().post(
  '/digital-wallets/validation',
  describeRoute({
    description:
      '[FramePay](https://docs.rebilly.com/docs/developer-docs/framepay/)\nis the recommended way to use when validating a digital wallet session.\n',
    operationId: 'PostDigitalWalletValidation',
    responses: {
      '201': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DigitalWalletValidationSchema)),
          },
        },
        description: 'Digital wallet validation was made.',
        headers: {
          'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
          'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
          'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
        },
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '422': ValidationErrorResponse,
    },
    security: [{ PublishableApiKey: [] }, { SecretApiKey: [] }, { JWT: [] }],
    summary: 'Validate a digital wallet session',
    tags: ['Payment Tokens'],
  }),
  validator('json', toStandardSchemaV1(DigitalWalletValidationSchema)),
  (c) => { throw new Error('Not implemented') },
)
