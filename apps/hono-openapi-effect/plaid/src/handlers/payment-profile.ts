import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PlaidErrorSchema,
  PaymentProfileCreateRequestSchema,
  PaymentProfileCreateResponseSchema,
  PaymentProfileGetRequestSchema,
  PaymentProfileGetResponseSchema,
  PaymentProfileRemoveRequestSchema,
  PaymentProfileRemoveResponseSchema,
} from '../components'

export const paymentProfileHandler = new Hono()
  .post(
    '/payment_profile/create',
    describeRoute({
      deprecated: true,
      tags: ['plaid'],
      summary: 'Create payment profile',
      externalDocs: { url: '/api/products/transfer/#payment_profilecreate' },
      operationId: 'paymentProfileCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentProfileCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    payment_profile_token:
                      'payment-profile-sandbox-eda0b25e-8ef3-4ebb-9ef7-1ef3db3c5ee8',
                    request_id: '4ciYmmesdqSiUAB',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use `/payment_profile/create` endpoint to create a new payment profile.\nTo initiate the account linking experience, call `/link/token/create` and provide the `payment_profile_token` in the `transfer.payment_profile_token` field.\nYou can then use the `payment_profile_token` when creating transfers using `/transfer/authorization/create` and `/transfer/create`.',
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentProfileCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_profile/get',
    describeRoute({
      deprecated: true,
      tags: ['plaid'],
      summary: 'Get payment profile',
      externalDocs: { url: '/api/products/transfer/#payment_profileget' },
      operationId: 'paymentProfileGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentProfileGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    status: 'READY',
                    updated_at: '2022-07-07T12:48:37Z',
                    created_at: '2022-07-05T12:48:37Z',
                    deleted_at: null,
                    request_id: '4ciYmmesdqSiUAB',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use `/payment_profile/get` endpoint to get the status of a given Payment Profile.',
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentProfileGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_profile/remove',
    describeRoute({
      deprecated: true,
      tags: ['plaid'],
      summary: 'Remove payment profile',
      externalDocs: { url: '/api/products/transfer/#payment_profileremove' },
      operationId: 'paymentProfileRemove',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentProfileRemoveResponseSchema)),
              examples: { 'example-1': { value: { request_id: '4ciYmmesdqSiUAB' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        "Use the `/payment_profile/remove` endpoint to remove a given Payment Profile. Once it's removed, it can no longer be used to create transfers.",
    }),
    validator('json', Schema.toStandardSchemaV1(PaymentProfileRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
