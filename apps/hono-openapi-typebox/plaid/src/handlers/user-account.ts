import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserAccountSessionGetRequestSchema,
  UserAccountSessionGetResponseSchema,
  UserAccountSessionEventSendRequestSchema,
  UserAccountSessionEventSendResponseSchema,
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

export const userAccountHandler = new Hono()
  .post(
    '/user_account/session/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve User Account',
      externalDocs: { url: '/api/products/layer/#user_accountsessionget' },
      operationId: 'userAccountSessionGet',
      description:
        'This endpoint returns user permissioned account data, including identity and Item access tokens, for use with [Plaid Layer](https://plaid.com/docs/layer). Note that end users are permitted to edit the prefilled identity data in the Link flow before sharing it with you; you should treat any identity data returned by this endpoint as user-submitted, unverified data. For a verification layer, you can add [Identity Verification](https://plaid.com/docs/identity-verification/) to your flow, or check the submitted identity data against bank account data from linked accounts using [Identity Match](https://plaid.com/docs/identity/#identity-match).',
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserAccountSessionGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    identity: {
                      name: { first_name: 'Leslie', last_name: 'Knope' },
                      address: {
                        street: '123 Main St.',
                        street2: '',
                        city: 'Pawnee',
                        region: 'IN',
                        postal_code: '41006',
                        country: 'US',
                      },
                      email: 'leslie@knope.com',
                      phone_number: '+14157452130',
                      date_of_birth: '1975-01-18',
                      ssn: '987654321',
                      ssn_last_4: '4321',
                    },
                    identity_edit_history: {
                      name: {
                        edits_current: 0,
                        edits_1d: 0,
                        edits_30d: 1,
                        edits_365d: 1,
                        edits_all_time: 1,
                      },
                      address: {
                        edits_current: 1,
                        edits_1d: 1,
                        edits_30d: 2,
                        edits_365d: 2,
                        edits_all_time: 2,
                      },
                      email: {
                        edits_current: 0,
                        edits_1d: 0,
                        edits_30d: 0,
                        edits_365d: 0,
                        edits_all_time: 0,
                      },
                      date_of_birth: {
                        edits_current: 0,
                        edits_1d: 0,
                        edits_30d: 0,
                        edits_365d: 0,
                        edits_all_time: 0,
                      },
                      official_document: {
                        ssn: {
                          edits_current: 0,
                          edits_1d: 0,
                          edits_30d: 0,
                          edits_365d: 0,
                          edits_all_time: 0,
                        },
                      },
                    },
                    items: [
                      {
                        item_id: 'Ed6bjNrDLJfGvZWwnkQlfxwoNz54B5C97ejBr',
                        access_token: 'access-sandbox-435beced-94e8-4df3-a181-1dde1cfa19f0',
                      },
                    ],
                    idv_session_status: 'success',
                    link_session_id: '00010203-0405-0607-0809-0a0b0c0d0e0f',
                    request_id: 'm8MDnv9okwxFNBV',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(UserAccountSessionGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_account/session/event/send',
    describeRoute({
      tags: ['plaid'],
      summary: 'Send User Account Session Event',
      externalDocs: { url: '/api/products/layer/#user_accountsessioneventsend' },
      operationId: 'userAccountSessionEventSend',
      description:
        'This endpoint allows sending client-specific events related to Layer sessions for analytics and tracking purposes.',
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserAccountSessionEventSendResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'm8MDnv9okwxFNBV' } } },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(UserAccountSessionEventSendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
