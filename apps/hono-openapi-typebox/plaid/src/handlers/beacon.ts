import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PlaidErrorSchema,
  BeaconAccountRiskEvaluateRequestSchema,
  BeaconAccountRiskEvaluateResponseSchema,
  BeaconDuplicateGetRequestSchema,
  BeaconDuplicateGetResponseSchema,
  BeaconReportCreateRequestSchema,
  BeaconReportCreateResponseSchema,
  BeaconReportGetRequestSchema,
  BeaconReportGetResponseSchema,
  BeaconReportListRequestSchema,
  BeaconReportListResponseSchema,
  BeaconReportSyndicationGetRequestSchema,
  BeaconReportSyndicationGetResponseSchema,
  BeaconReportSyndicationListRequestSchema,
  BeaconReportSyndicationListResponseSchema,
  BeaconUserAccountInsightsGetRequestSchema,
  BeaconUserAccountInsightsGetResponseSchema,
  BeaconUserCreateRequestSchema,
  BeaconUserCreateResponseSchema,
  BeaconUserGetRequestSchema,
  BeaconUserGetResponseSchema,
  BeaconUserHistoryListRequestSchema,
  BeaconUserHistoryListResponseSchema,
  BeaconUserReviewRequestSchema,
  BeaconUserUpdateRequestSchema,
  BeaconUserUpdateResponseSchema,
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

export const beaconHandler = new Hono()
  .post(
    '/beacon/account_risk/v1/evaluate',
    describeRoute({
      tags: ['plaid'],
      summary: '(Deprecated) Evaluate risk of a bank account',
      deprecated: true,
      externalDocs: { url: 'none' },
      operationId: 'beaconAccountRiskEvaluate',
      description:
        'Use `/beacon/account_risk/v1/evaluate` to get risk insights for a linked account.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BeaconAccountRiskEvaluateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    accounts: [
                      {
                        account_id: 'mbVr0axYMECQ07NJ5gXnHRM9DeD2RJCxm9roR',
                        attributes: {
                          days_since_first_plaid_connection: 510,
                          plaid_connections_count_7d: 6,
                          plaid_connections_count_30d: 7,
                          total_plaid_connections_count: 15,
                        },
                        subtype: 'checking',
                        type: 'depository',
                      },
                    ],
                    request_id: 'mdqfuVxeoza6mhu',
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
    validator('json', toStandardSchemaV1(BeaconAccountRiskEvaluateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/user/create',
    describeRoute({
      summary: '(Deprecated) Create a Beacon User',
      deprecated: true,
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BeaconUserCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    item_ids: ['515cd85321d3649aecddc015'],
                    id: 'becusr_42cF1MNo42r9Xj',
                    version: 1,
                    created_at: '2020-07-24T03:26:02Z',
                    updated_at: '2020-07-24T03:26:02Z',
                    status: 'cleared',
                    program_id: 'becprg_11111111111111',
                    client_user_id: 'your-db-id-3b24110',
                    user: {
                      date_of_birth: '1990-05-29',
                      name: { given_name: 'Leslie', family_name: 'Knope' },
                      address: {
                        street: '123 Main St.',
                        street2: 'Unit 42',
                        city: 'Pawnee',
                        region: 'IN',
                        postal_code: '46001',
                        country: 'US',
                      },
                      email_address: 'user@example.com',
                      phone_number: '+19876543212',
                      id_number: { value: '123456789', type: 'us_ssn' },
                      ip_address: '192.0.2.42',
                      depository_accounts: [
                        {
                          account_mask: '4000',
                          routing_number: '021000021',
                          added_at: '2020-07-24T03:26:02Z',
                        },
                      ],
                    },
                    audit_trail: {
                      source: 'dashboard',
                      dashboard_user_id: '54350110fedcbaf01234ffee',
                      timestamp: '2020-07-24T03:26:02Z',
                    },
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'beaconUserCreate',
      description:
        "Create and scan a Beacon User against your Beacon Program, according to your program's settings.\n\nWhen you submit a new user to `/beacon/user/create`, several checks are performed immediately:\n\n  - The user's PII (provided within the `user` object) is searched against all other users within the Beacon Program you specified. If a match is found that violates your program's \"Duplicate Information Filtering\" settings, the user will be returned with a status of `pending_review`.\n\n  - The user's PII is also searched against all fraud reports created by your organization across all of your Beacon Programs. If the user's data matches a fraud report that your team created, the user will be returned with a status of `rejected`.\n\n  - Finally, the user's PII is searched against all fraud reports shared with the Beacon Network by other companies. If a matching fraud report is found, the user will be returned with a `pending_review` status if your program has enabled automatic flagging based on network fraud.",
      externalDocs: { url: '/api/products/beacon/#beaconusercreate' },
    }),
    validator('json', toStandardSchemaV1(BeaconUserCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/user/get',
    describeRoute({
      summary: '(Deprecated) Get a Beacon User',
      deprecated: true,
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BeaconUserGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    item_ids: ['515cd85321d3649aecddc015'],
                    id: 'becusr_42cF1MNo42r9Xj',
                    version: 1,
                    created_at: '2020-07-24T03:26:02Z',
                    updated_at: '2020-07-24T03:26:02Z',
                    status: 'cleared',
                    program_id: 'becprg_11111111111111',
                    client_user_id: 'your-db-id-3b24110',
                    user: {
                      date_of_birth: '1990-05-29',
                      name: { given_name: 'Leslie', family_name: 'Knope' },
                      address: {
                        street: '123 Main St.',
                        street2: 'Unit 42',
                        city: 'Pawnee',
                        region: 'IN',
                        postal_code: '46001',
                        country: 'US',
                      },
                      email_address: 'user@example.com',
                      phone_number: '+19876543212',
                      id_number: { value: '123456789', type: 'us_ssn' },
                      ip_address: '192.0.2.42',
                      depository_accounts: [
                        {
                          account_mask: '4000',
                          routing_number: '021000021',
                          added_at: '2020-07-24T03:26:02Z',
                        },
                      ],
                    },
                    audit_trail: {
                      source: 'dashboard',
                      dashboard_user_id: '54350110fedcbaf01234ffee',
                      timestamp: '2020-07-24T03:26:02Z',
                    },
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'beaconUserGet',
      description:
        'Fetch a Beacon User.\n\nThe Beacon User is returned with all of their associated information and a `status` based on the Beacon Network duplicate record and fraud checks.\n',
      externalDocs: { url: '/api/products/beacon/#beaconuserget' },
    }),
    validator('json', toStandardSchemaV1(BeaconUserGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/user/review',
    describeRoute({
      summary: '(Deprecated) Review a Beacon User',
      deprecated: true,
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BeaconUserGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    item_ids: ['515cd85321d3649aecddc015'],
                    id: 'becusr_42cF1MNo42r9Xj',
                    version: 1,
                    created_at: '2020-07-24T03:26:02Z',
                    updated_at: '2020-07-24T03:26:02Z',
                    status: 'cleared',
                    program_id: 'becprg_11111111111111',
                    client_user_id: 'your-db-id-3b24110',
                    user: {
                      date_of_birth: '1990-05-29',
                      name: { given_name: 'Leslie', family_name: 'Knope' },
                      address: {
                        street: '123 Main St.',
                        street2: 'Unit 42',
                        city: 'Pawnee',
                        region: 'IN',
                        postal_code: '46001',
                        country: 'US',
                      },
                      email_address: 'user@example.com',
                      phone_number: '+19876543212',
                      id_number: { value: '123456789', type: 'us_ssn' },
                      ip_address: '192.0.2.42',
                      depository_accounts: [
                        {
                          account_mask: '4000',
                          routing_number: '021000021',
                          added_at: '2020-07-24T03:26:02Z',
                        },
                      ],
                    },
                    audit_trail: {
                      source: 'dashboard',
                      dashboard_user_id: '54350110fedcbaf01234ffee',
                      timestamp: '2020-07-24T03:26:02Z',
                    },
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'beaconUserReview',
      description:
        "Update the status of a Beacon User.\n\nWhen updating a Beacon User's status via this endpoint, Plaid validates that the status change is consistent with the related state for this Beacon User. Specifically, we will check:\n\n1. Whether there are any associated Beacon Reports connected to the Beacon User, and\n2. Whether there are any confirmed Beacon Report Syndications connected to the Beacon User.\n\nWhen updating a Beacon User's status to `rejected`, we enforce that either a Beacon Report has been created for the Beacon User or a Beacon Report Syndication has been confirmed.\nWhen updating a Beacon User's status to `cleared`, we enforce that there are no active Beacon Reports or confirmed Beacon Report Syndications associated with the user. If you previously created a Beacon Report for this user, you must delete it before updating the Beacon User's status to `cleared`.\nThere are no restrictions on updating a Beacon User's status to `pending_review`.\n\nIf these conditions are not met, the request will be rejected with an error explaining the issue.",
      externalDocs: { url: '/api/products/beacon/#beaconuserreview' },
    }),
    validator('json', toStandardSchemaV1(BeaconUserReviewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/report/create',
    describeRoute({
      summary: '(Deprecated) Create a Beacon Report',
      deprecated: true,
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BeaconReportCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    id: 'becrpt_11111111111111',
                    beacon_user_id: 'becusr_42cF1MNo42r9Xj',
                    created_at: '2020-07-24T03:26:02Z',
                    type: 'first_party',
                    fraud_date: '1990-05-29',
                    event_date: '1990-05-29',
                    fraud_amount: { iso_currency_code: 'USD', value: 100 },
                    audit_trail: {
                      source: 'dashboard',
                      dashboard_user_id: '54350110fedcbaf01234ffee',
                      timestamp: '2020-07-24T03:26:02Z',
                    },
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'beaconReportCreate',
      description: 'Create a fraud report for a given Beacon User.',
      externalDocs: { url: '/api/products/beacon/#beaconreportcreate' },
    }),
    validator('json', toStandardSchemaV1(BeaconReportCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/report/list',
    describeRoute({
      summary: '(Deprecated) List Beacon Reports for a Beacon User',
      deprecated: true,
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BeaconReportListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    beacon_reports: [
                      {
                        id: 'becrpt_11111111111111',
                        beacon_user_id: 'becusr_42cF1MNo42r9Xj',
                        created_at: '2020-07-24T03:26:02Z',
                        type: 'first_party',
                        fraud_date: '1990-05-29',
                        event_date: '1990-05-29',
                        fraud_amount: { iso_currency_code: 'USD', value: 100 },
                        audit_trail: {
                          source: 'dashboard',
                          dashboard_user_id: '54350110fedcbaf01234ffee',
                          timestamp: '2020-07-24T03:26:02Z',
                        },
                      },
                    ],
                    next_cursor: 'eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM',
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'beaconReportList',
      description:
        'Use the `/beacon/report/list` endpoint to view all Beacon Reports you created for a specific Beacon User. The reports returned by this endpoint are exclusively reports you created for a specific user. A Beacon User can only have one active report at a time, but a new report can be created if a previous report has been deleted. The results from this endpoint are paginated; the `next_cursor` field will be populated if there is another page of results that can be retrieved. To fetch the next page, pass the `next_cursor` value as the `cursor` parameter in the next request.',
      externalDocs: { url: '/api/products/beacon/#beaconreportlist' },
    }),
    validator('json', toStandardSchemaV1(BeaconReportListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/report_syndication/list',
    describeRoute({
      summary: '(Deprecated) List Beacon Report Syndications for a Beacon User',
      deprecated: true,
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BeaconReportSyndicationListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    beacon_report_syndications: [
                      {
                        id: 'becrsn_11111111111111',
                        beacon_user_id: 'becusr_42cF1MNo42r9Xj',
                        report: {
                          id: 'becrpt_11111111111111',
                          created_at: '2020-07-24T03:26:02Z',
                          type: 'first_party',
                          fraud_date: '1990-05-29',
                          event_date: '1990-05-29',
                        },
                        analysis: {
                          address: 'match',
                          date_of_birth: 'match',
                          email_address: 'match',
                          name: 'match',
                          id_number: 'match',
                          ip_address: 'match',
                          phone_number: 'match',
                          depository_accounts: [
                            {
                              account_mask: '4000',
                              routing_number: '021000021',
                              match_status: 'match',
                            },
                          ],
                        },
                      },
                    ],
                    next_cursor: 'eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM',
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'beaconReportSyndicationList',
      description:
        'Use the `/beacon/report_syndication/list` endpoint to view all Beacon Reports that have been syndicated to a specific Beacon User. This endpoint returns Beacon Report Syndications which are references to Beacon Reports created either by you, or another Beacon customer, that matched the specified Beacon User. A Beacon User can have multiple active Beacon Report Syndications at once. The results from this endpoint are paginated; the `next_cursor` field will be populated if there is another page of results that can be retrieved. To fetch the next page, pass the `next_cursor` value as the `cursor` parameter in the next request.',
      externalDocs: { url: '/api/products/beacon/#beaconreport_syndicationlist' },
    }),
    validator('json', toStandardSchemaV1(BeaconReportSyndicationListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/report/get',
    describeRoute({
      summary: '(Deprecated) Get a Beacon Report',
      deprecated: true,
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BeaconReportGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    id: 'becrpt_11111111111111',
                    beacon_user_id: 'becusr_42cF1MNo42r9Xj',
                    created_at: '2020-07-24T03:26:02Z',
                    type: 'first_party',
                    fraud_date: '1990-05-29',
                    event_date: '1990-05-29',
                    fraud_amount: { iso_currency_code: 'USD', value: 100 },
                    audit_trail: {
                      source: 'dashboard',
                      dashboard_user_id: '54350110fedcbaf01234ffee',
                      timestamp: '2020-07-24T03:26:02Z',
                    },
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'beaconReportGet',
      description: 'Returns a Beacon Report for a given Beacon Report ID.',
      externalDocs: { url: '/api/products/beacon/#beaconreportget' },
    }),
    validator('json', toStandardSchemaV1(BeaconReportGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/report_syndication/get',
    describeRoute({
      summary: '(Deprecated) Get a Beacon Report Syndication',
      deprecated: true,
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BeaconReportSyndicationGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    id: 'becrsn_11111111111111',
                    beacon_user_id: 'becusr_42cF1MNo42r9Xj',
                    report: {
                      id: 'becrpt_11111111111111',
                      created_at: '2020-07-24T03:26:02Z',
                      type: 'first_party',
                      fraud_date: '1990-05-29',
                      event_date: '1990-05-29',
                    },
                    analysis: {
                      address: 'match',
                      date_of_birth: 'match',
                      email_address: 'match',
                      name: 'match',
                      id_number: 'match',
                      ip_address: 'match',
                      phone_number: 'match',
                      depository_accounts: [
                        {
                          account_mask: '4000',
                          routing_number: '021000021',
                          match_status: 'match',
                        },
                      ],
                    },
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'beaconReportSyndicationGet',
      description: 'Returns a Beacon Report Syndication for a given Beacon Report Syndication id.',
      externalDocs: { url: '/api/products/beacon/#beaconreport_syndicationget' },
    }),
    validator('json', toStandardSchemaV1(BeaconReportSyndicationGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/user/update',
    describeRoute({
      summary: '(Deprecated) Update the identity data of a Beacon User',
      deprecated: true,
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BeaconUserUpdateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    item_ids: ['515cd85321d3649aecddc015'],
                    id: 'becusr_42cF1MNo42r9Xj',
                    version: 1,
                    created_at: '2020-07-24T03:26:02Z',
                    updated_at: '2020-07-24T03:26:02Z',
                    status: 'cleared',
                    program_id: 'becprg_11111111111111',
                    client_user_id: 'your-db-id-3b24110',
                    user: {
                      date_of_birth: '1990-05-29',
                      name: { given_name: 'Leslie', family_name: 'Knope' },
                      address: {
                        street: '123 Main St.',
                        street2: 'Unit 42',
                        city: 'Pawnee',
                        region: 'IN',
                        postal_code: '46001',
                        country: 'US',
                      },
                      email_address: 'user@example.com',
                      phone_number: '+19876543212',
                      id_number: { value: '123456789', type: 'us_ssn' },
                      ip_address: '192.0.2.42',
                      depository_accounts: [
                        {
                          account_mask: '4000',
                          routing_number: '021000021',
                          added_at: '2020-07-24T03:26:02Z',
                        },
                      ],
                    },
                    audit_trail: {
                      source: 'dashboard',
                      dashboard_user_id: '54350110fedcbaf01234ffee',
                      timestamp: '2020-07-24T03:26:02Z',
                    },
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'beaconUserUpdate',
      description:
        "Update the identity data for a Beacon User in your Beacon Program or add new accounts to the Beacon User.\n\nSimilar to `/beacon/user/create`, several checks are performed immediately when you submit an identity data change to `/beacon/user/update`:\n\n  - The user's updated PII is searched against all other users within the Beacon Program you specified. If a match is found that violates your program's \"Duplicate Information Filtering\" settings, the user will be returned with a status of `pending_review`.\n\n  - The user's updated PII is also searched against all fraud reports created by your organization across all of your Beacon Programs. If the user's data matches a fraud report that your team created, the user will be returned with a status of `rejected`.\n\n  - Finally, the user's PII is searched against all fraud reports shared with the Beacon Network by other companies. If a matching fraud report is found, the user will be returned with a `pending_review` status if your program has enabled automatic flagging based on network fraud.\n\nPlaid maintains a version history for each Beacon User, so the Beacon User's identity data before and after the update is retained as separate versions.",
      externalDocs: { url: '/api/products/beacon/#beaconuserupdate' },
    }),
    validator('json', toStandardSchemaV1(BeaconUserUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/duplicate/get',
    describeRoute({
      summary: '(Deprecated) Get a Beacon Duplicate',
      deprecated: true,
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BeaconDuplicateGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    id: 'becdup_11111111111111',
                    beacon_user1: { id: 'becusr_42cF1MNo42r9Xj', version: 1 },
                    beacon_user2: { id: 'becusr_42cF1MNo42r9Xj', version: 1 },
                    analysis: {
                      address: 'match',
                      date_of_birth: 'match',
                      email_address: 'match',
                      name: 'match',
                      id_number: 'match',
                      ip_address: 'match',
                      phone_number: 'match',
                    },
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'beaconDuplicateGet',
      description:
        'Returns a Beacon Duplicate for a given Beacon Duplicate id.\n\nA Beacon Duplicate represents a pair of similar Beacon Users within your organization.\n\nTwo Beacon User revisions are returned for each Duplicate record in either the `beacon_user1` or `beacon_user2` response fields.\n\nThe `analysis` field in the response indicates which fields matched between `beacon_user1` and `beacon_user2`.\n',
      externalDocs: { url: '/api/products/beacon/#beaconduplicateget' },
    }),
    validator('json', toStandardSchemaV1(BeaconDuplicateGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/user/history/list',
    describeRoute({
      summary: "(Deprecated) List a Beacon User's history",
      deprecated: true,
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BeaconUserHistoryListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    beacon_users: [
                      {
                        item_ids: ['515cd85321d3649aecddc015'],
                        id: 'becusr_42cF1MNo42r9Xj',
                        version: 1,
                        created_at: '2020-07-24T03:26:02Z',
                        updated_at: '2020-07-24T03:26:02Z',
                        status: 'cleared',
                        program_id: 'becprg_11111111111111',
                        client_user_id: 'your-db-id-3b24110',
                        user: {
                          date_of_birth: '1990-05-29',
                          name: { given_name: 'Leslie', family_name: 'Knope' },
                          address: {
                            street: '123 Main St.',
                            street2: 'Unit 42',
                            city: 'Pawnee',
                            region: 'IN',
                            postal_code: '46001',
                            country: 'US',
                          },
                          email_address: 'user@example.com',
                          phone_number: '+19876543212',
                          id_number: { value: '123456789', type: 'us_ssn' },
                          ip_address: '192.0.2.42',
                          depository_accounts: [
                            {
                              account_mask: '4000',
                              routing_number: '021000021',
                              added_at: '2020-07-24T03:26:02Z',
                            },
                          ],
                        },
                        audit_trail: {
                          source: 'dashboard',
                          dashboard_user_id: '54350110fedcbaf01234ffee',
                          timestamp: '2020-07-24T03:26:02Z',
                        },
                      },
                    ],
                    next_cursor: 'eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM',
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'beaconUserHistoryList',
      description: 'List all changes to the Beacon User in reverse-chronological order.',
      externalDocs: { url: '/api/products/beacon/#beaconuserhistorylist' },
    }),
    validator('json', toStandardSchemaV1(BeaconUserHistoryListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beacon/user/account_insights/get',
    describeRoute({
      summary: '(Deprecated) Get Account Insights for a Beacon User',
      deprecated: true,
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BeaconUserAccountInsightsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    beacon_user_id: 'becusr_42cF1MNo42r9Xj',
                    created_at: '2020-07-24T03:26:02Z',
                    updated_at: '2020-07-24T03:26:02Z',
                    bank_account_insights: {
                      item_id: '515cd85321d3649aecddc015',
                      accounts: [
                        {
                          account_id: 'blgvvBlXw3cq5GMPwqB6s6q4dLKB9WcVqGDGo',
                          type: 'depository',
                          subtype: 'checking',
                          attributes: {
                            days_since_first_plaid_connection: 1,
                            is_account_closed: false,
                            is_account_frozen_or_restricted: false,
                            total_plaid_connections_count: 1,
                            plaid_connections_count_7d: 1,
                            plaid_connections_count_30d: 1,
                            failed_plaid_non_oauth_authentication_attempts_count_3d: 1,
                            plaid_non_oauth_authentication_attempts_count_3d: 1,
                            failed_plaid_non_oauth_authentication_attempts_count_7d: 1,
                            plaid_non_oauth_authentication_attempts_count_7d: 1,
                            failed_plaid_non_oauth_authentication_attempts_count_30d: 1,
                            plaid_non_oauth_authentication_attempts_count_30d: 1,
                            distinct_ip_addresses_count_3d: 1,
                            distinct_ip_addresses_count_7d: 1,
                            distinct_ip_addresses_count_30d: 1,
                            distinct_ip_addresses_count_90d: 1,
                            distinct_user_agents_count_3d: 1,
                            distinct_user_agents_count_7d: 1,
                            distinct_user_agents_count_30d: 1,
                            distinct_user_agents_count_90d: 1,
                            address_change_count_28d: 1,
                            email_change_count_28d: 2,
                            phone_change_count_28d: 1,
                            address_change_count_90d: 3,
                            email_change_count_90d: 4,
                            phone_change_count_90d: 2,
                            days_since_account_opening: 365,
                            days_since_first_observed_transaction: 180,
                          },
                        },
                      ],
                    },
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'beaconUserAccountInsightsGet',
      description:
        'Get Account Insights for all Accounts linked to this Beacon User. The insights for each account are computed based on the information that was last retrieved from the financial institution.',
      externalDocs: { url: '/api/products/beacon/#beaconuseraccount_insightsget' },
    }),
    validator('json', toStandardSchemaV1(BeaconUserAccountInsightsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
