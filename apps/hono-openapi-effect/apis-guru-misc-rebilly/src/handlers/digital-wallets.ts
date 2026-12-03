import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DigitalWalletValidationSchema,
  ForbiddenResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(DigitalWalletValidationSchema)),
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
  validator('json', Schema.toStandardSchemaV1(DigitalWalletValidationSchema)),
  (c) => { throw new Error('Not implemented') },
)
