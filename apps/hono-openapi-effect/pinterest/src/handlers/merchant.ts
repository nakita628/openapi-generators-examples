import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { MerchantStatusResponseSchema, PinterestLibErrorSchema } from '../components'

export const merchantHandler = new Hono().get(
  '/merchant/:merchant_id/status',
  describeRoute({
    operationId: 'merchant_status/get',
    summary: 'Get merchant status',
    description: 'Get the approval status of a merchant, including any pending reasons.',
    responses: {
      '200': {
        description: 'The request has succeeded.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MerchantStatusResponseSchema)),
          },
        },
      },
      '400': {
        description: 'The request could not be understood by the server due to unexpected data.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
          },
        },
      },
      '401': {
        description: 'Authentication is required and has either failed or not been provided.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
          },
        },
      },
      '403': {
        description:
          'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
          },
        },
      },
      '404': {
        description: 'The requested resource could not be found on this server.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
          },
        },
      },
      '429': {
        description:
          'The user has sent too many requests in a given amount of time and is being rate limited.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
          },
        },
      },
      default: {
        description: 'An unexpected error response.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
          },
        },
      },
    },
    security: [{ pinterest_oauth2: ['catalogs:read'] }],
    tags: ['merchant_status'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ merchant_id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
