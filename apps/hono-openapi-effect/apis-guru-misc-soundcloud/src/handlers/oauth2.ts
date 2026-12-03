import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AuthorizationCodeSchema,
  ErrorSchema,
  PasswordSchema,
  RefreshTokenSchema,
  UnauthorizedResponse,
} from '../components'

export const oauth2Handler = new Hono().post(
  '/oauth2/token',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json; charset=utf-8': {
            examples: {
              ExpiringToken: { $ref: '#/components/examples/ExpiringToken' },
              NonExpiringToken: { $ref: '#/components/examples/NonExpiringToken' },
            },
          },
        },
        description: 'Success',
      },
      '400': {
        content: {
          'application/json': {
            examples: {
              BadRequest: { $ref: '#/components/examples/BadRequest' },
              ErrorInvalidGrant: { $ref: '#/components/examples/ErrorInvalidGrant' },
              ErrorUnsupportedGrant: { $ref: '#/components/examples/ErrorUnsupportedGrant' },
            },
            schema: resolver(Schema.toStandardSchemaV1(Schema.Union([ErrorSchema]))),
          },
        },
        description: 'Bad Request',
      },
      '401': UnauthorizedResponse,
    },
    security: [{ ClientId: [] }],
    summary:
      'This endpoint accepts POST requests and is used to provision access tokens once a user has authorized your application.',
    tags: ['oauth'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Union([AuthorizationCodeSchema, RefreshTokenSchema, PasswordSchema]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
