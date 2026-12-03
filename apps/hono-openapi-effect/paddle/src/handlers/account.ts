import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RequestIdSchema,
  AccountDetailsSchema,
  MetaSchema,
  ErrorResponseSchema,
  AccountDetailsUpdateSchema,
} from '../components'

export const accountHandler = new Hono()
  .get(
    '/account',
    describeRoute({
      operationId: 'get-account',
      summary: 'Get account',
      description: "Returns the business identity of the account that you're authenticated as.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: AccountDetailsSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Get account (200)': {
                  summary: 'Get account (200)',
                  value: {
                    data: {
                      id: 'slr_01k1e8w9df9pz73s399svdkxtg',
                      legacy_id: '15839',
                      legal_name: 'AeroEdit Inc.',
                      display_name: 'AeroEdit',
                      website: 'https://example.com',
                      email: 'hello@example.com',
                    },
                    meta: { request_id: '9bcdcc29-e180-4055-ad3d-d37e5dc5e56d' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Account'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/account/get-account',
        description: 'Get account',
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account',
    describeRoute({
      operationId: 'patch-account',
      summary: 'Update account',
      description:
        "Updates the business identity of the account that you're authenticated as.\n\nSend only the fields that you want to change. Fields that you omit keep their current value.\n\n`email` is the only field that you can change. `legal_name`, `display_name`, and `website` appear\non legal and compliance documents, so only Paddle can change them. To change them, contact Paddle support.\n\nReturns an `account_email_conflict` error if the email address is already in use by another account.\n\nIf successful, your response includes a copy of the updated account entity.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: AccountDetailsSchema, meta: MetaSchema }),
                ),
              ),
              examples: {
                'Update account (200)': {
                  summary: 'Update account (200)',
                  value: {
                    data: {
                      id: 'slr_01k1e8w9df9pz73s399svdkxtg',
                      legacy_id: '15839',
                      legal_name: 'AeroEdit Inc.',
                      display_name: 'AeroEdit',
                      website: 'https://example.com',
                      email: 'billing@example.com',
                    },
                    meta: { request_id: 'b2c4a1f6-3d8e-4a91-9c07-1e5f8b2d6a34' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      tags: ['Account'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/account/patch-account',
        description: 'Update account',
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AccountDetailsUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
