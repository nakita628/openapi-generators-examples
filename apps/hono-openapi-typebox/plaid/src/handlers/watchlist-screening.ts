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
      summary: 'Create a watchlist screening for an entity',
      operationId: 'watchlistScreeningEntityCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WatchlistScreeningEntityCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    id: 'entscr_52xR9LKo77r1Np',
                    search_terms: {
                      entity_watchlist_program_id: 'entprg_2eRPsDnL66rZ7H',
                      legal_name: 'Al-Qaida',
                      document_number: 'C31195855',
                      email_address: 'user@example.com',
                      country: 'US',
                      phone_number: '+14025671234',
                      url: 'https://example.com',
                      version: 1,
                    },
                    assignee: '54350110fedcbaf01234ffee',
                    status: 'cleared',
                    client_user_id: 'your-db-id-3b24110',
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
      description:
        'Create a new entity watchlist screening to check your customer against watchlists defined in the associated entity watchlist program. If your associated program has ongoing screening enabled, this is the profile information that will be used to monitor your customer over time.',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentitycreate' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/get',
    describeRoute({
      summary: 'Get an entity screening',
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WatchlistScreeningEntityGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    id: 'entscr_52xR9LKo77r1Np',
                    search_terms: {
                      entity_watchlist_program_id: 'entprg_2eRPsDnL66rZ7H',
                      legal_name: 'Al-Qaida',
                      document_number: 'C31195855',
                      email_address: 'user@example.com',
                      country: 'US',
                      phone_number: '+14025671234',
                      url: 'https://example.com',
                      version: 1,
                    },
                    assignee: '54350110fedcbaf01234ffee',
                    status: 'cleared',
                    client_user_id: 'your-db-id-3b24110',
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
      operationId: 'watchlistScreeningEntityGet',
      description: 'Retrieve an entity watchlist screening.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentityget' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/history/list',
    describeRoute({
      summary: 'List history for entity watchlist screenings',
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningEntityHistoryListResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    entity_watchlist_screenings: [
                      {
                        id: 'entscr_52xR9LKo77r1Np',
                        search_terms: {
                          entity_watchlist_program_id: 'entprg_2eRPsDnL66rZ7H',
                          legal_name: 'Al-Qaida',
                          document_number: 'C31195855',
                          email_address: 'user@example.com',
                          country: 'US',
                          phone_number: '+14025671234',
                          url: 'https://example.com',
                          version: 1,
                        },
                        assignee: '54350110fedcbaf01234ffee',
                        status: 'cleared',
                        client_user_id: 'your-db-id-3b24110',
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
      operationId: 'watchlistScreeningEntityHistoryList',
      description:
        'List all changes to the entity watchlist screening in reverse-chronological order. If the watchlist screening has not been edited, no history will be returned.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentityhistorylist' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityHistoryListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/hit/list',
    describeRoute({
      summary: 'List hits for entity watchlist screenings',
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WatchlistScreeningEntityHitListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    entity_watchlist_screening_hits: [
                      {
                        id: 'enthit_52xR9LKo77r1Np',
                        review_status: 'pending_review',
                        first_active: '2020-07-24T03:26:02Z',
                        inactive_since: '2020-07-24T03:26:02Z',
                        historical_since: '2020-07-24T03:26:02Z',
                        list_code: 'EU_CON',
                        plaid_uid: 'uid_3NggckTimGSJHS',
                        source_uid: '26192ABC',
                        sub_programs: [],
                        analysis: {
                          documents: 'match',
                          email_addresses: 'match',
                          locations: 'match',
                          names: 'match',
                          phone_numbers: 'match',
                          urls: 'match',
                          search_terms_version: 1,
                        },
                        data: {
                          documents: [
                            {
                              analysis: { summary: 'match' },
                              data: { type: 'swift', number: 'C31195855' },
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
                              data: { full: 'Florida, US', country: 'US' },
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
                              data: { type: 'phone', phone_number: '+14025671234' },
                            },
                          ],
                          urls: [
                            {
                              analysis: { summary: 'match' },
                              data: { url: 'https://example.com' },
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
      operationId: 'watchlistScreeningEntityHitList',
      description: 'List all hits for the entity watchlist screening.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentityhitlist' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityHitListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/list',
    describeRoute({
      summary: 'List entity watchlist screenings',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WatchlistScreeningEntityListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    entity_watchlist_screenings: [
                      {
                        id: 'entscr_52xR9LKo77r1Np',
                        search_terms: {
                          entity_watchlist_program_id: 'entprg_2eRPsDnL66rZ7H',
                          legal_name: 'Al-Qaida',
                          document_number: 'C31195855',
                          email_address: 'user@example.com',
                          country: 'US',
                          phone_number: '+14025671234',
                          url: 'https://example.com',
                          version: 1,
                        },
                        assignee: '54350110fedcbaf01234ffee',
                        status: 'cleared',
                        client_user_id: 'your-db-id-3b24110',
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
      operationId: 'watchlistScreeningEntityList',
      description: 'List all entity screenings.',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentitylist' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/program/get',
    describeRoute({
      summary: 'Get entity watchlist screening program',
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningEntityProgramGetResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    id: 'entprg_2eRPsDnL66rZ7H',
                    created_at: '2020-07-24T03:26:02Z',
                    is_rescanning_enabled: true,
                    lists_enabled: ['EU_CON'],
                    name: 'Sample Program',
                    name_sensitivity: 'balanced',
                    audit_trail: {
                      source: 'dashboard',
                      dashboard_user_id: '54350110fedcbaf01234ffee',
                      timestamp: '2020-07-24T03:26:02Z',
                    },
                    is_archived: false,
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'watchlistScreeningEntityProgramGet',
      description: 'Get an entity watchlist screening program',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentityprogramget' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityProgramGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/program/list',
    describeRoute({
      summary: 'List entity watchlist screening programs',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningEntityProgramListResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    entity_watchlist_programs: [
                      {
                        id: 'entprg_2eRPsDnL66rZ7H',
                        created_at: '2020-07-24T03:26:02Z',
                        is_rescanning_enabled: true,
                        lists_enabled: ['EU_CON'],
                        name: 'Sample Program',
                        name_sensitivity: 'balanced',
                        audit_trail: {
                          source: 'dashboard',
                          dashboard_user_id: '54350110fedcbaf01234ffee',
                          timestamp: '2020-07-24T03:26:02Z',
                        },
                        is_archived: false,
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
      operationId: 'watchlistScreeningEntityProgramList',
      description: 'List all entity watchlist screening programs',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentityprogramlist' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityProgramListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/review/create',
    describeRoute({
      summary: 'Create a review for an entity watchlist screening',
      operationId: 'watchlistScreeningEntityReviewCreate',
      description:
        'Create a review for an entity watchlist screening. Reviews are compliance reports created by users in your organization regarding the relevance of potential hits found by Plaid.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningEntityReviewCreateResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    id: 'entrev_aCLNRxK3UVzn2r',
                    confirmed_hits: ['enthit_52xR9LKo77r1Np'],
                    dismissed_hits: ['enthit_52xR9LKo77r1Np'],
                    comment: 'These look like legitimate matches, rejecting the customer.',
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
      tags: ['plaid'],
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentityreviewcreate' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityReviewCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/review/list',
    describeRoute({
      summary: 'List reviews for entity watchlist screenings',
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningEntityReviewListResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    entity_watchlist_screening_reviews: [
                      {
                        id: 'entrev_aCLNRxK3UVzn2r',
                        confirmed_hits: ['enthit_52xR9LKo77r1Np'],
                        dismissed_hits: ['enthit_52xR9LKo77r1Np'],
                        comment: 'These look like legitimate matches, rejecting the customer.',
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
      operationId: 'watchlistScreeningEntityReviewList',
      description:
        'List all reviews for a particular entity watchlist screening. Reviews are compliance reports created by users in your organization regarding the relevance of potential hits found by Plaid.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentityreviewlist' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityReviewListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/update',
    describeRoute({
      summary: 'Update an entity screening',
      operationId: 'watchlistScreeningEntityUpdate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WatchlistScreeningEntityUpdateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    id: 'entscr_52xR9LKo77r1Np',
                    search_terms: {
                      entity_watchlist_program_id: 'entprg_2eRPsDnL66rZ7H',
                      legal_name: 'Al-Qaida',
                      document_number: 'C31195855',
                      email_address: 'user@example.com',
                      country: 'US',
                      phone_number: '+14025671234',
                      url: 'https://example.com',
                      version: 1,
                    },
                    assignee: '54350110fedcbaf01234ffee',
                    status: 'cleared',
                    client_user_id: 'your-db-id-3b24110',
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
      description: 'Update an entity watchlist screening.',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningentityupdate' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningEntityUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/create',
    describeRoute({
      summary: 'Create a watchlist screening for a person',
      operationId: 'watchlistScreeningIndividualCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningIndividualCreateResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    id: 'scr_52xR9LKo77r1Np',
                    search_terms: {
                      watchlist_program_id: 'prg_2eRPsDnL66rZ7H',
                      legal_name: 'Aleksey Potemkin',
                      date_of_birth: '1990-05-29',
                      document_number: 'C31195855',
                      country: 'US',
                      version: 1,
                    },
                    assignee: '54350110fedcbaf01234ffee',
                    status: 'cleared',
                    client_user_id: 'your-db-id-3b24110',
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
      description:
        'Create a new Watchlist Screening to check your customer against watchlists defined in the associated Watchlist Program. If your associated program has ongoing screening enabled, this is the profile information that will be used to monitor your customer over time.',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividualcreate' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/get',
    describeRoute({
      summary: 'Retrieve an individual watchlist screening',
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WatchlistScreeningIndividualGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    id: 'scr_52xR9LKo77r1Np',
                    search_terms: {
                      watchlist_program_id: 'prg_2eRPsDnL66rZ7H',
                      legal_name: 'Aleksey Potemkin',
                      date_of_birth: '1990-05-29',
                      document_number: 'C31195855',
                      country: 'US',
                      version: 1,
                    },
                    assignee: '54350110fedcbaf01234ffee',
                    status: 'cleared',
                    client_user_id: 'your-db-id-3b24110',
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
      operationId: 'watchlistScreeningIndividualGet',
      description: 'Retrieve a previously created individual watchlist screening',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividualget' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/history/list',
    describeRoute({
      summary: 'List history for individual watchlist screenings',
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningIndividualHistoryListResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    watchlist_screenings: [
                      {
                        id: 'scr_52xR9LKo77r1Np',
                        search_terms: {
                          watchlist_program_id: 'prg_2eRPsDnL66rZ7H',
                          legal_name: 'Aleksey Potemkin',
                          date_of_birth: '1990-05-29',
                          document_number: 'C31195855',
                          country: 'US',
                          version: 1,
                        },
                        assignee: '54350110fedcbaf01234ffee',
                        status: 'cleared',
                        client_user_id: 'your-db-id-3b24110',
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
      operationId: 'watchlistScreeningIndividualHistoryList',
      description:
        'List all changes to the individual watchlist screening in reverse-chronological order. If the watchlist screening has not been edited, no history will be returned.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividualhistorylist' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualHistoryListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/hit/list',
    describeRoute({
      summary: 'List hits for individual watchlist screening',
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningIndividualHitListResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    watchlist_screening_hits: [
                      {
                        id: 'scrhit_52xR9LKo77r1Np',
                        review_status: 'pending_review',
                        first_active: '2020-07-24T03:26:02Z',
                        inactive_since: '2020-07-24T03:26:02Z',
                        historical_since: '2020-07-24T03:26:02Z',
                        list_code: 'US_SDN',
                        plaid_uid: 'uid_3NggckTimGSJHS',
                        source_uid: '26192ABC',
                        sub_programs: ['SDGT'],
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
                              data: { type: 'passport', number: 'C31195855' },
                            },
                          ],
                          locations: [
                            {
                              analysis: { summary: 'match' },
                              data: { full: 'Florida, US', country: 'US' },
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
      operationId: 'watchlistScreeningIndividualHitList',
      description: 'List all hits found by Plaid for a particular individual watchlist screening.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividualhitlist' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualHitListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/list',
    describeRoute({
      summary: 'List Individual Watchlist Screenings',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WatchlistScreeningIndividualListResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    watchlist_screenings: [
                      {
                        id: 'scr_52xR9LKo77r1Np',
                        search_terms: {
                          watchlist_program_id: 'prg_2eRPsDnL66rZ7H',
                          legal_name: 'Aleksey Potemkin',
                          date_of_birth: '1990-05-29',
                          document_number: 'C31195855',
                          country: 'US',
                          version: 1,
                        },
                        assignee: '54350110fedcbaf01234ffee',
                        status: 'cleared',
                        client_user_id: 'your-db-id-3b24110',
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
      operationId: 'watchlistScreeningIndividualList',
      description: 'List previously created watchlist screenings for individuals',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividuallist' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/program/get',
    describeRoute({
      summary: 'Get individual watchlist screening program',
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningIndividualProgramGetResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    id: 'prg_2eRPsDnL66rZ7H',
                    created_at: '2020-07-24T03:26:02Z',
                    is_rescanning_enabled: true,
                    lists_enabled: ['US_SDN'],
                    name: 'Sample Program',
                    name_sensitivity: 'balanced',
                    audit_trail: {
                      source: 'dashboard',
                      dashboard_user_id: '54350110fedcbaf01234ffee',
                      timestamp: '2020-07-24T03:26:02Z',
                    },
                    is_archived: false,
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'watchlistScreeningIndividualProgramGet',
      description: 'Get an individual watchlist screening program',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividualprogramget' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualProgramGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/program/list',
    describeRoute({
      summary: 'List individual watchlist screening programs',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningIndividualProgramListResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    watchlist_programs: [
                      {
                        id: 'prg_2eRPsDnL66rZ7H',
                        created_at: '2020-07-24T03:26:02Z',
                        is_rescanning_enabled: true,
                        lists_enabled: ['US_SDN'],
                        name: 'Sample Program',
                        name_sensitivity: 'balanced',
                        audit_trail: {
                          source: 'dashboard',
                          dashboard_user_id: '54350110fedcbaf01234ffee',
                          timestamp: '2020-07-24T03:26:02Z',
                        },
                        is_archived: false,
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
      operationId: 'watchlistScreeningIndividualProgramList',
      description: 'List all individual watchlist screening programs',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividualprogramlist' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualProgramListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/review/create',
    describeRoute({
      summary: 'Create a review for an individual watchlist screening',
      operationId: 'watchlistScreeningIndividualReviewCreate',
      description:
        'Create a review for the individual watchlist screening. Reviews are compliance reports created by users in your organization regarding the relevance of potential hits found by Plaid.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningIndividualReviewCreateResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    id: 'rev_aCLNRxK3UVzn2r',
                    confirmed_hits: ['scrhit_52xR9LKo77r1Np'],
                    dismissed_hits: ['scrhit_52xR9LKo77r1Np'],
                    comment: 'These look like legitimate matches, rejecting the customer.',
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
      tags: ['plaid'],
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividualreviewcreate' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualReviewCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/review/list',
    describeRoute({
      summary: 'List reviews for individual watchlist screenings',
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningIndividualReviewListResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    watchlist_screening_reviews: [
                      {
                        id: 'rev_aCLNRxK3UVzn2r',
                        confirmed_hits: ['scrhit_52xR9LKo77r1Np'],
                        dismissed_hits: ['scrhit_52xR9LKo77r1Np'],
                        comment: 'These look like legitimate matches, rejecting the customer.',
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
      operationId: 'watchlistScreeningIndividualReviewList',
      description: 'List all reviews for the individual watchlist screening.',
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividualreviewlist' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualReviewListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/update',
    describeRoute({
      summary: 'Update individual watchlist screening',
      operationId: 'watchlistScreeningIndividualUpdate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(WatchlistScreeningIndividualUpdateResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    id: 'scr_52xR9LKo77r1Np',
                    search_terms: {
                      watchlist_program_id: 'prg_2eRPsDnL66rZ7H',
                      legal_name: 'Aleksey Potemkin',
                      date_of_birth: '1990-05-29',
                      document_number: 'C31195855',
                      country: 'US',
                      version: 1,
                    },
                    assignee: '54350110fedcbaf01234ffee',
                    status: 'cleared',
                    client_user_id: 'your-db-id-3b24110',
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
      description:
        'Update a specific individual watchlist screening. This endpoint can be used to add additional customer information, correct outdated information, add a reference id, assign the individual to a reviewer, and update which program it is associated with. Please note that you may not update `search_terms` and `status` at the same time since editing `search_terms` may trigger an automatic `status` change.',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/monitor/#watchlist_screeningindividualupdate' },
    }),
    validator('json', toStandardSchemaV1(WatchlistScreeningIndividualUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
