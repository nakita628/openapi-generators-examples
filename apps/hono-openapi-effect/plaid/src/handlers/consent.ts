import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PlaidErrorSchema,
  ConsentEventsGetRequestSchema,
  ConsentEventsGetResponseSchema,
} from '../components'

export const consentHandler = new Hono().post(
  '/consent/events/get',
  describeRoute({
    tags: ['plaid'],
    summary: 'List a historical log of item consent events',
    externalDocs: { url: '/api/consent/#consenteventsget' },
    operationId: 'consentEventsGet',
    description:
      'List a historical log of Item consent events. Consent logs are only available for events occurring on or after November 7, 2024. Extremely recent events (occurring within the past 12 hours) may not be available via this endpoint. Up to three years of consent logs will be available via the endpoint.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConsentEventsGetResponseSchema)),
            examples: {
              'example-1': {
                value: {
                  request_id: 'm8MDnv9okwxFNBV',
                  consent_events: [
                    {
                      item_id: 'Ed6bjNrDLJfGvZWwnkQlfxwoNz54B5C97ejBr',
                      event_type: 'CONSENT_GRANTED',
                      event_code: 'USER_AGREEMENT',
                      institution_id: 'ins_123456',
                      institution_name: 'Platypus bank',
                      initiator: 'END_USER',
                      created_at: '2019-02-15T15:51:39Z',
                    },
                    {
                      item_id: 'Ed6bjNrDLJfGvZWwnkQlfxwoNz54B5C97ejBr',
                      event_type: 'CONSENT_GRANTED',
                      event_code: 'USE_CASES',
                      institution_id: 'ins_123456',
                      institution_name: 'Platypus bank',
                      initiator: 'END_USER',
                      created_at: '2019-02-15T15:52:39Z',
                      consented_use_cases: [
                        'Send and receive money',
                        'Track and manage your finances',
                      ],
                    },
                    {
                      item_id: 'Ed6bjNrDLJfGvZWwnkQlfxwoNz54B5C97ejBr',
                      event_type: 'CONSENT_GRANTED',
                      event_code: 'DATA_SCOPES',
                      institution_id: 'ins_123456',
                      institution_name: 'Platypus bank',
                      initiator: 'END_USER',
                      created_at: '2019-02-15T15:52:39Z',
                      consented_data_scopes: [
                        'account and balance info',
                        'contact details',
                        'account and routing number',
                      ],
                    },
                    {
                      item_id: 'Ed6bjNrDLJfGvZWwnkQlfxwoNz54B5C97ejBr',
                      event_type: 'CONSENT_GRANTED',
                      event_code: 'ACCOUNT_SCOPES',
                      institution_id: 'ins_123456',
                      institution_name: 'Platypus bank',
                      initiator: 'END_USER',
                      created_at: '2019-02-15T15:53:39Z',
                      consented_accounts: [
                        {
                          account_id: 'blgvvBlXw3cq5GMPwqB6s6q4dLKB9WcVqGDGo',
                          mask: '0000',
                          name: 'Plaid Checking',
                          official_name: 'Plaid Gold Standard 0% Interest Checking',
                          type: 'depository',
                          subtype: 'checking',
                        },
                      ],
                    },
                    {
                      item_id: 'Ed6bjNrDLJfGvZWwnkQlfxwoNz54B5C97ejBr',
                      event_type: 'CONSENT_REVOKED',
                      event_code: 'REVOCATION',
                      institution_id: 'ins_123456',
                      institution_name: 'Platypus bank',
                      initiator: 'END_USER',
                      created_at: '2020-02-20T15:53:39Z',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      default: {
        description: 'Error response.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(ConsentEventsGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
