import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaymentProfileCreateRequestSchema,
  PaymentProfileCreateResponseSchema,
  PaymentProfileGetRequestSchema,
  PaymentProfileGetResponseSchema,
  PaymentProfileRemoveRequestSchema,
  PaymentProfileRemoveResponseSchema,
  PlaidErrorSchema,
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

export const paymentProfileHandler = new Hono()
  .post(
    '/payment_profile/create',
    describeRoute({
      description:
        'Use `/payment_profile/create` endpoint to create a new payment profile.\nTo initiate the account linking experience, call `/link/token/create` and provide the `payment_profile_token` in the `transfer.payment_profile_token` field.\nYou can then use the `payment_profile_token` when creating transfers using `/transfer/authorization/create` and `/transfer/create`.',
      externalDocs: { url: '/api/products/transfer/#payment_profilecreate' },
      operationId: 'paymentProfileCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    payment_profile_token:
                      'payment-profile-sandbox-eda0b25e-8ef3-4ebb-9ef7-1ef3db3c5ee8',
                    request_id: '4ciYmmesdqSiUAB',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PaymentProfileCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Create payment profile',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PaymentProfileCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_profile/get',
    describeRoute({
      description:
        'Use `/payment_profile/get` endpoint to get the status of a given Payment Profile.',
      externalDocs: { url: '/api/products/transfer/#payment_profileget' },
      operationId: 'paymentProfileGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    created_at: '2022-07-05T12:48:37Z',
                    deleted_at: null,
                    request_id: '4ciYmmesdqSiUAB',
                    status: 'READY',
                    updated_at: '2022-07-07T12:48:37Z',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PaymentProfileGetResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Get payment profile',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PaymentProfileGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_profile/remove',
    describeRoute({
      description:
        'Use the `/payment_profile/remove` endpoint to remove a given Payment Profile. Once it’s removed, it can no longer be used to create transfers.',
      externalDocs: { url: '/api/products/transfer/#payment_profileremove' },
      operationId: 'paymentProfileRemove',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: '4ciYmmesdqSiUAB' } } },
              schema: resolver(toStandardSchemaV1(PaymentProfileRemoveResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Remove payment profile',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PaymentProfileRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
