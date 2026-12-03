import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WatchlistScreeningEntityCreateRequestSchema,
  WatchlistScreeningEntityCreateResponseSchema,
  WatchlistScreeningEntityGetRequestSchema,
  WatchlistScreeningEntityGetResponseSchema,
  WatchlistScreeningEntityHistoryListRequestSchema,
  WatchlistScreeningEntityHistoryListResponseSchema,
  WatchlistScreeningEntityHitListRequestSchema,
  WatchlistScreeningEntityHitListResponseSchema,
  WatchlistScreeningEntityListRequestSchema,
  WatchlistScreeningEntityListResponseSchema,
  WatchlistScreeningEntityProgramGetRequestSchema,
  WatchlistScreeningEntityProgramGetResponseSchema,
  WatchlistScreeningEntityProgramListRequestSchema,
  WatchlistScreeningEntityProgramListResponseSchema,
  WatchlistScreeningEntityReviewCreateRequestSchema,
  WatchlistScreeningEntityReviewCreateResponseSchema,
  WatchlistScreeningEntityReviewListRequestSchema,
  WatchlistScreeningEntityReviewListResponseSchema,
  WatchlistScreeningEntityUpdateRequestSchema,
  WatchlistScreeningEntityUpdateResponseSchema,
  WatchlistScreeningIndividualCreateRequestSchema,
  WatchlistScreeningIndividualCreateResponseSchema,
  WatchlistScreeningIndividualGetRequestSchema,
  WatchlistScreeningIndividualGetResponseSchema,
  WatchlistScreeningIndividualHistoryListRequestSchema,
  WatchlistScreeningIndividualHistoryListResponseSchema,
  WatchlistScreeningIndividualHitListRequestSchema,
  WatchlistScreeningIndividualHitListResponseSchema,
  WatchlistScreeningIndividualListRequestSchema,
  WatchlistScreeningIndividualListResponseSchema,
  WatchlistScreeningIndividualProgramGetRequestSchema,
  WatchlistScreeningIndividualProgramGetResponseSchema,
  WatchlistScreeningIndividualProgramListRequestSchema,
  WatchlistScreeningIndividualProgramListResponseSchema,
  WatchlistScreeningIndividualReviewCreateRequestSchema,
  WatchlistScreeningIndividualReviewCreateResponseSchema,
  WatchlistScreeningIndividualReviewListRequestSchema,
  WatchlistScreeningIndividualReviewListResponseSchema,
  WatchlistScreeningIndividualUpdateRequestSchema,
  WatchlistScreeningIndividualUpdateResponseSchema,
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

export const watchlistScreeningHandler = new Hono()
  .post(
    '/watchlist_screening/entity/create',
    describeRoute({
      description:
        'Create a new entity watchlist screening to check your customer against watchlists defined in the associated entity watchlist program. If your associated program has ongoing screening enabled, this is the profile information that will be used to monitor your customer over time.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentitycreate' },
      operationId: 'watchlistScreeningEntityCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    assignee: '54350110fedcbaf01234ffee',
                    audit_trail: {
                      dashboard_user_id: '54350110fedcbaf01234ffee',
                      source: 'dashboard',
                      timestamp: '2020-07-24T03:26:02Z',
                    },
                    client_user_id: 'your-db-id-3b24110',
                    id: 'entscr_52xR9LKo77r1Np',
                    request_id: 'saKrIBuEB9qJZng',
                    search_terms: {
                      country: 'US',
                      document_number: 'C31195855',
                      email_address: 'user@example.com',
                      entity_watchlist_program_id: 'entprg_2eRPsDnL66rZ7H',
                      legal_name: 'Al-Qaida',
                      phone_number: '+14025671234',
                      url: 'https://example.com',
                      version: 1,
                    },
                    status: 'cleared',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WatchlistScreeningEntityCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a watchlist screening for an entity',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/get',
    describeRoute({
      description: 'Retrieve an entity watchlist screening.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentityget' },
      operationId: 'watchlistScreeningEntityGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    assignee: '54350110fedcbaf01234ffee',
                    audit_trail: {
                      dashboard_user_id: '54350110fedcbaf01234ffee',
                      source: 'dashboard',
                      timestamp: '2020-07-24T03:26:02Z',
                    },
                    client_user_id: 'your-db-id-3b24110',
                    id: 'entscr_52xR9LKo77r1Np',
                    request_id: 'saKrIBuEB9qJZng',
                    search_terms: {
                      country: 'US',
                      document_number: 'C31195855',
                      email_address: 'user@example.com',
                      entity_watchlist_program_id: 'entprg_2eRPsDnL66rZ7H',
                      legal_name: 'Al-Qaida',
                      phone_number: '+14025671234',
                      url: 'https://example.com',
                      version: 1,
                    },
                    status: 'cleared',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WatchlistScreeningEntityGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get an entity screening',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/history/list',
    describeRoute({
      description:
        'List all changes to the entity watchlist screening in reverse-chronological order. If the watchlist screening has not been edited, no history will be returned.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentityhistorylist' },
      operationId: 'watchlistScreeningEntityHistoryList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    entity_watchlist_screenings: [
                      {
                        assignee: '54350110fedcbaf01234ffee',
                        audit_trail: {
                          dashboard_user_id: '54350110fedcbaf01234ffee',
                          source: 'dashboard',
                          timestamp: '2020-07-24T03:26:02Z',
                        },
                        client_user_id: 'your-db-id-3b24110',
                        id: 'entscr_52xR9LKo77r1Np',
                        search_terms: {
                          country: 'US',
                          document_number: 'C31195855',
                          email_address: 'user@example.com',
                          entity_watchlist_program_id: 'entprg_2eRPsDnL66rZ7H',
                          legal_name: 'Al-Qaida',
                          phone_number: '+14025671234',
                          url: 'https://example.com',
                          version: 1,
                        },
                        status: 'cleared',
                      },
                    ],
                    next_cursor: 'eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM',
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningEntityHistoryListResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List history for entity watchlist screenings',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityHistoryListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/hit/list',
    describeRoute({
      description: 'List all hits for the entity watchlist screening.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentityhitlist' },
      operationId: 'watchlistScreeningEntityHitList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    entity_watchlist_screening_hits: [
                      {
                        analysis: {
                          documents: 'match',
                          email_addresses: 'match',
                          locations: 'match',
                          names: 'match',
                          phone_numbers: 'match',
                          search_terms_version: 1,
                          urls: 'match',
                        },
                        data: {
                          documents: [
                            {
                              analysis: { summary: 'match' },
                              data: { number: 'C31195855', type: 'swift' },
                            },
                          ],
                          email_addresses: [
                            {
                              analysis: { summary: 'match' },
                              data: { email_address: 'user@example.com' },
                            },
                          ],
                          locations: [
                            {
                              analysis: { summary: 'match' },
                              data: { country: 'US', full: 'Florida, US' },
                            },
                          ],
                          names: [
                            {
                              analysis: { summary: 'match' },
                              data: {
                                full: 'Al Qaida',
                                is_primary: false,
                                weak_alias_determination: 'none',
                              },
                            },
                          ],
                          phone_numbers: [
                            {
                              analysis: { summary: 'match' },
                              data: { phone_number: '+14025671234', type: 'phone' },
                            },
                          ],
                          urls: [
                            {
                              analysis: { summary: 'match' },
                              data: { url: 'https://example.com' },
                            },
                          ],
                        },
                        first_active: '2020-07-24T03:26:02Z',
                        historical_since: '2020-07-24T03:26:02Z',
                        id: 'enthit_52xR9LKo77r1Np',
                        inactive_since: '2020-07-24T03:26:02Z',
                        list_code: 'EU_CON',
                        plaid_uid: 'uid_3NggckTimGSJHS',
                        review_status: 'pending_review',
                        source_uid: '26192ABC',
                      },
                    ],
                    next_cursor: 'eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM',
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WatchlistScreeningEntityHitListResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List hits for entity watchlist screenings',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityHitListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/list',
    describeRoute({
      description: 'List all entity screenings.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentitylist' },
      operationId: 'watchlistScreeningEntityList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    entity_watchlist_screenings: [
                      {
                        assignee: '54350110fedcbaf01234ffee',
                        audit_trail: {
                          dashboard_user_id: '54350110fedcbaf01234ffee',
                          source: 'dashboard',
                          timestamp: '2020-07-24T03:26:02Z',
                        },
                        client_user_id: 'your-db-id-3b24110',
                        id: 'entscr_52xR9LKo77r1Np',
                        search_terms: {
                          country: 'US',
                          document_number: 'C31195855',
                          email_address: 'user@example.com',
                          entity_watchlist_program_id: 'entprg_2eRPsDnL66rZ7H',
                          legal_name: 'Al-Qaida',
                          phone_number: '+14025671234',
                          url: 'https://example.com',
                          version: 1,
                        },
                        status: 'cleared',
                      },
                    ],
                    next_cursor: 'eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM',
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WatchlistScreeningEntityListResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List entity watchlist screenings',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/program/get',
    describeRoute({
      description: 'Get an entity watchlist screening program',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentityprogramget' },
      operationId: 'watchlistScreeningEntityProgramGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    audit_trail: {
                      dashboard_user_id: '54350110fedcbaf01234ffee',
                      source: 'dashboard',
                      timestamp: '2020-07-24T03:26:02Z',
                    },
                    created_at: '2020-07-24T03:26:02Z',
                    id: 'entprg_2eRPsDnL66rZ7H',
                    is_archived: false,
                    is_rescanning_enabled: true,
                    lists_enabled: ['EU_CON'],
                    name: 'Sample Program',
                    name_sensitivity: 'balanced',
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningEntityProgramGetResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get entity watchlist screening program',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityProgramGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/program/list',
    describeRoute({
      description: 'List all entity watchlist screening programs',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentityprogramlist' },
      operationId: 'watchlistScreeningEntityProgramList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    entity_watchlist_programs: [
                      {
                        audit_trail: {
                          dashboard_user_id: '54350110fedcbaf01234ffee',
                          source: 'dashboard',
                          timestamp: '2020-07-24T03:26:02Z',
                        },
                        created_at: '2020-07-24T03:26:02Z',
                        id: 'entprg_2eRPsDnL66rZ7H',
                        is_archived: false,
                        is_rescanning_enabled: true,
                        lists_enabled: ['EU_CON'],
                        name: 'Sample Program',
                        name_sensitivity: 'balanced',
                      },
                    ],
                    next_cursor: 'eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM',
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningEntityProgramListResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List entity watchlist screening programs',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityProgramListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/review/create',
    describeRoute({
      description:
        'Create a review for an entity watchlist screening. Reviews are compliance reports created by users in your organization regarding the relevance of potential hits found by Plaid.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentityreviewcreate' },
      operationId: 'watchlistScreeningEntityReviewCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    audit_trail: {
                      dashboard_user_id: '54350110fedcbaf01234ffee',
                      source: 'dashboard',
                      timestamp: '2020-07-24T03:26:02Z',
                    },
                    comment: 'These look like legitimate matches, rejecting the customer.',
                    confirmed_hits: ['enthit_52xR9LKo77r1Np'],
                    dismissed_hits: ['enthit_52xR9LKo77r1Np'],
                    id: 'entrev_aCLNRxK3UVzn2r',
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningEntityReviewCreateResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a review for an entity watchlist screening',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityReviewCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/review/list',
    describeRoute({
      description:
        'List all reviews for a particular entity watchlist screening. Reviews are compliance reports created by users in your organization regarding the relevance of potential hits found by Plaid.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentityreviewlist' },
      operationId: 'watchlistScreeningEntityReviewList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    entity_watchlist_screening_reviews: [
                      {
                        audit_trail: {
                          dashboard_user_id: '54350110fedcbaf01234ffee',
                          source: 'dashboard',
                          timestamp: '2020-07-24T03:26:02Z',
                        },
                        comment: 'These look like legitimate matches, rejecting the customer.',
                        confirmed_hits: ['enthit_52xR9LKo77r1Np'],
                        dismissed_hits: ['enthit_52xR9LKo77r1Np'],
                        id: 'entrev_aCLNRxK3UVzn2r',
                      },
                    ],
                    next_cursor: 'eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM',
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningEntityReviewListResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List reviews for entity watchlist screenings',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityReviewListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/update',
    describeRoute({
      description: 'Update an entity watchlist screening.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentityupdate' },
      operationId: 'watchlistScreeningEntityUpdate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    assignee: '54350110fedcbaf01234ffee',
                    audit_trail: {
                      dashboard_user_id: '54350110fedcbaf01234ffee',
                      source: 'dashboard',
                      timestamp: '2020-07-24T03:26:02Z',
                    },
                    client_user_id: 'your-db-id-3b24110',
                    id: 'entscr_52xR9LKo77r1Np',
                    request_id: 'saKrIBuEB9qJZng',
                    search_terms: {
                      country: 'US',
                      document_number: 'C31195855',
                      email_address: 'user@example.com',
                      entity_watchlist_program_id: 'entprg_2eRPsDnL66rZ7H',
                      legal_name: 'Al-Qaida',
                      phone_number: '+14025671234',
                      url: 'https://example.com',
                      version: 1,
                    },
                    status: 'cleared',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WatchlistScreeningEntityUpdateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update an entity screening',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/create',
    describeRoute({
      description:
        'Create a new Watchlist Screening to check your customer against watchlists defined in the associated Watchlist Program. If your associated program has ongoing screening enabled, this is the profile information that will be used to monitor your customer over time.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividualcreate' },
      operationId: 'watchlistScreeningIndividualCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    assignee: '54350110fedcbaf01234ffee',
                    audit_trail: {
                      dashboard_user_id: '54350110fedcbaf01234ffee',
                      source: 'dashboard',
                      timestamp: '2020-07-24T03:26:02Z',
                    },
                    client_user_id: 'your-db-id-3b24110',
                    id: 'scr_52xR9LKo77r1Np',
                    request_id: 'saKrIBuEB9qJZng',
                    search_terms: {
                      country: 'US',
                      date_of_birth: '1990-05-29',
                      document_number: 'C31195855',
                      legal_name: 'Aleksey Potemkin',
                      version: 1,
                      watchlist_program_id: 'prg_2eRPsDnL66rZ7H',
                    },
                    status: 'cleared',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningIndividualCreateResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a watchlist screening for a person',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/get',
    describeRoute({
      description: 'Retrieve a previously created individual watchlist screening',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividualget' },
      operationId: 'watchlistScreeningIndividualGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    assignee: '54350110fedcbaf01234ffee',
                    audit_trail: {
                      dashboard_user_id: '54350110fedcbaf01234ffee',
                      source: 'dashboard',
                      timestamp: '2020-07-24T03:26:02Z',
                    },
                    client_user_id: 'your-db-id-3b24110',
                    id: 'scr_52xR9LKo77r1Np',
                    request_id: 'saKrIBuEB9qJZng',
                    search_terms: {
                      country: 'US',
                      date_of_birth: '1990-05-29',
                      document_number: 'C31195855',
                      legal_name: 'Aleksey Potemkin',
                      version: 1,
                      watchlist_program_id: 'prg_2eRPsDnL66rZ7H',
                    },
                    status: 'cleared',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WatchlistScreeningIndividualGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve an individual watchlist screening',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/history/list',
    describeRoute({
      description:
        'List all changes to the individual watchlist screening in reverse-chronological order. If the watchlist screening has not been edited, no history will be returned.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividualhistorylist' },
      operationId: 'watchlistScreeningIndividualHistoryList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    next_cursor: 'eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM',
                    request_id: 'saKrIBuEB9qJZng',
                    watchlist_screenings: [
                      {
                        assignee: '54350110fedcbaf01234ffee',
                        audit_trail: {
                          dashboard_user_id: '54350110fedcbaf01234ffee',
                          source: 'dashboard',
                          timestamp: '2020-07-24T03:26:02Z',
                        },
                        client_user_id: 'your-db-id-3b24110',
                        id: 'scr_52xR9LKo77r1Np',
                        search_terms: {
                          country: 'US',
                          date_of_birth: '1990-05-29',
                          document_number: 'C31195855',
                          legal_name: 'Aleksey Potemkin',
                          version: 1,
                          watchlist_program_id: 'prg_2eRPsDnL66rZ7H',
                        },
                        status: 'cleared',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningIndividualHistoryListResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List history for individual watchlist screenings',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualHistoryListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/hit/list',
    describeRoute({
      description: 'List all hits found by Plaid for a particular individual watchlist screening.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividualhitlist' },
      operationId: 'watchlistScreeningIndividualHitList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    next_cursor: 'eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM',
                    request_id: 'saKrIBuEB9qJZng',
                    watchlist_screening_hits: [
                      {
                        analysis: {
                          dates_of_birth: 'match',
                          documents: 'match',
                          locations: 'match',
                          names: 'match',
                          search_terms_version: 1,
                        },
                        data: {
                          dates_of_birth: [
                            {
                              analysis: { summary: 'match' },
                              data: { beginning: '1990-05-29', ending: '1990-05-29' },
                            },
                          ],
                          documents: [
                            {
                              analysis: { summary: 'match' },
                              data: { number: 'C31195855', type: 'passport' },
                            },
                          ],
                          locations: [
                            {
                              analysis: { summary: 'match' },
                              data: { country: 'US', full: 'Florida, US' },
                            },
                          ],
                          names: [
                            {
                              analysis: { summary: 'match' },
                              data: {
                                full: 'Aleksey Potemkin',
                                is_primary: false,
                                weak_alias_determination: 'none',
                              },
                            },
                          ],
                        },
                        first_active: '2020-07-24T03:26:02Z',
                        historical_since: '2020-07-24T03:26:02Z',
                        id: 'scrhit_52xR9LKo77r1Np',
                        inactive_since: '2020-07-24T03:26:02Z',
                        list_code: 'US_SDN',
                        plaid_uid: 'uid_3NggckTimGSJHS',
                        review_status: 'pending_review',
                        source_uid: '26192ABC',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningIndividualHitListResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List hits for individual watchlist screening',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualHitListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/list',
    describeRoute({
      description: 'List previously created watchlist screenings for individuals',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividuallist' },
      operationId: 'watchlistScreeningIndividualList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    next_cursor: 'eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM',
                    request_id: 'saKrIBuEB9qJZng',
                    watchlist_screenings: [
                      {
                        assignee: '54350110fedcbaf01234ffee',
                        audit_trail: {
                          dashboard_user_id: '54350110fedcbaf01234ffee',
                          source: 'dashboard',
                          timestamp: '2020-07-24T03:26:02Z',
                        },
                        client_user_id: 'your-db-id-3b24110',
                        id: 'scr_52xR9LKo77r1Np',
                        search_terms: {
                          country: 'US',
                          date_of_birth: '1990-05-29',
                          document_number: 'C31195855',
                          legal_name: 'Aleksey Potemkin',
                          version: 1,
                          watchlist_program_id: 'prg_2eRPsDnL66rZ7H',
                        },
                        status: 'cleared',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WatchlistScreeningIndividualListResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List Individual Watchlist Screenings',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/program/get',
    describeRoute({
      description: 'Get an individual watchlist screening program',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividualprogramget' },
      operationId: 'watchlistScreeningIndividualProgramGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    audit_trail: {
                      dashboard_user_id: '54350110fedcbaf01234ffee',
                      source: 'dashboard',
                      timestamp: '2020-07-24T03:26:02Z',
                    },
                    created_at: '2020-07-24T03:26:02Z',
                    id: 'prg_2eRPsDnL66rZ7H',
                    is_archived: false,
                    is_rescanning_enabled: true,
                    lists_enabled: ['US_SDN'],
                    name: 'Sample Program',
                    name_sensitivity: 'balanced',
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningIndividualProgramGetResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get individual watchlist screening program',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualProgramGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/program/list',
    describeRoute({
      description: 'List all individual watchlist screening programs',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividualprogramlist' },
      operationId: 'watchlistScreeningIndividualProgramList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    next_cursor: 'eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM',
                    request_id: 'saKrIBuEB9qJZng',
                    watchlist_programs: [
                      {
                        audit_trail: {
                          dashboard_user_id: '54350110fedcbaf01234ffee',
                          source: 'dashboard',
                          timestamp: '2020-07-24T03:26:02Z',
                        },
                        created_at: '2020-07-24T03:26:02Z',
                        id: 'prg_2eRPsDnL66rZ7H',
                        is_archived: false,
                        is_rescanning_enabled: true,
                        lists_enabled: ['US_SDN'],
                        name: 'Sample Program',
                        name_sensitivity: 'balanced',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningIndividualProgramListResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List individual watchlist screening programs',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualProgramListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/review/create',
    describeRoute({
      description:
        'Create a review for the individual watchlist screening. Reviews are compliance reports created by users in your organization regarding the relevance of potential hits found by Plaid.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividualreviewcreate' },
      operationId: 'watchlistScreeningIndividualReviewCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    audit_trail: {
                      dashboard_user_id: '54350110fedcbaf01234ffee',
                      source: 'dashboard',
                      timestamp: '2020-07-24T03:26:02Z',
                    },
                    comment: 'These look like legitimate matches, rejecting the customer.',
                    confirmed_hits: ['scrhit_52xR9LKo77r1Np'],
                    dismissed_hits: ['scrhit_52xR9LKo77r1Np'],
                    id: 'rev_aCLNRxK3UVzn2r',
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningIndividualReviewCreateResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a review for an individual watchlist screening',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualReviewCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/review/list',
    describeRoute({
      description: 'List all reviews for the individual watchlist screening.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividualreviewlist' },
      operationId: 'watchlistScreeningIndividualReviewList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    next_cursor: 'eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM',
                    request_id: 'saKrIBuEB9qJZng',
                    watchlist_screening_reviews: [
                      {
                        audit_trail: {
                          dashboard_user_id: '54350110fedcbaf01234ffee',
                          source: 'dashboard',
                          timestamp: '2020-07-24T03:26:02Z',
                        },
                        comment: 'These look like legitimate matches, rejecting the customer.',
                        confirmed_hits: ['scrhit_52xR9LKo77r1Np'],
                        dismissed_hits: ['scrhit_52xR9LKo77r1Np'],
                        id: 'rev_aCLNRxK3UVzn2r',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningIndividualReviewListResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List reviews for individual watchlist screenings',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualReviewListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/update',
    describeRoute({
      description:
        'Update a specific individual watchlist screening. This endpoint can be used to add additional customer information, correct outdated information, add a reference id, assign the individual to a reviewer, and update which program it is associated with. Please note that you may not update `search_terms` and `status` at the same time since editing `search_terms` may trigger an automatic `status` change.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividualupdate' },
      operationId: 'watchlistScreeningIndividualUpdate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    assignee: '54350110fedcbaf01234ffee',
                    audit_trail: {
                      dashboard_user_id: '54350110fedcbaf01234ffee',
                      source: 'dashboard',
                      timestamp: '2020-07-24T03:26:02Z',
                    },
                    client_user_id: 'your-db-id-3b24110',
                    id: 'scr_52xR9LKo77r1Np',
                    request_id: 'saKrIBuEB9qJZng',
                    search_terms: {
                      country: 'US',
                      date_of_birth: '1990-05-29',
                      document_number: 'C31195855',
                      legal_name: 'Aleksey Potemkin',
                      version: 1,
                      watchlist_program_id: 'prg_2eRPsDnL66rZ7H',
                    },
                    status: 'cleared',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningIndividualUpdateResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update individual watchlist screening',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
