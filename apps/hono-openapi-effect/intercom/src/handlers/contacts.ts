import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BannerListSchema,
  BannerDismissSchema,
  BulkCreateContactsRequestSchema,
  BulkDeleteContactsRequestSchema,
  BulkUpdateContactsRequestSchema,
  CompanySchema,
  ContactSchema,
  ContactAttachedCompaniesSchema,
  ContactDeletedSchema,
  ContactActivityListSchema,
  ContactListSchema,
  ContactsBulkJobSchema,
  ContactSearchRequestSchema,
  ContactSegmentsSchema,
  ContactArchivedSchema,
  ContactUnarchivedSchema,
  DeletedContactListSchema,
  ContactBlockedSchema,
  CreateContactRequestSchema,
  ErrorSchema,
  IntercomVersionSchema,
  MergeContactsRequestSchema,
  MergeHistoryListSchema,
  MergePreviewRequestSchema,
  MergePreviewResponseSchema,
  NoteSchema,
  NoteListSchema,
  SubscriptionTypeSchema,
  SubscriptionTypeListSchema,
  TagSchema,
  TagListSchema,
  UpdateContactRequestSchema,
  UnauthorizedResponse,
} from '../components'

export const contactsHandler = new Hono()
  .get(
    '/contacts/:contact_id/companies',
    describeRoute({
      summary: 'List attached companies for contact',
      tags: ['Contacts', 'Companies'],
      operationId: 'listCompaniesForAContact',
      description: 'You can fetch a list of companies that are associated to a contact.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'company',
                        company_id: '1',
                        id: '6762f0a61bb69f9f2193bb55',
                        app_id: 'this_is_an_id213_that_should_be_at_least_',
                        name: 'company12',
                        remote_created_at: 1734537382,
                        created_at: 1734537382,
                        updated_at: 1734537382,
                        last_request_at: 1734364582,
                        monthly_spend: 0,
                        session_count: 0,
                        user_count: 1,
                        tags: { type: 'tag.list', tags: [] },
                        segments: { type: 'segment.list', segments: [] },
                        plan: {},
                        custom_attributes: {},
                        notes: {
                          type: 'note.list',
                          data: [],
                          url: '/companies/6762f0a61bb69f9f2193bb55/notes',
                          total_count: 0,
                          has_more: false,
                        },
                      },
                    ],
                    pages: { type: 'pages', next: null, page: 1, per_page: 50, total_pages: 1 },
                    total_count: 1,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactAttachedCompaniesSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Per page too big': {
                  value: {
                    type: 'error.list',
                    request_id: '3f1c2b9e-6a4d-4c8e-9b7a-2d5e8f0a1c34',
                    errors: [{ code: 'parameter_invalid', message: 'Per Page is too big' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '565a4f38-5fa9-451d-bcf0-32076f79517f',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '32c856ba-901b-49c4-8e8d-d43fc3ee6ea5',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(60))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ jsonSchemaExamples: [50] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
            .annotate({ jsonSchemaExamples: ['desc'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/companies',
    describeRoute({
      summary: 'Attach a Contact to a Company',
      tags: ['Companies', 'Contacts'],
      operationId: 'attachContactToACompany',
      description:
        'You can attach a company to a single contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful',
          content: {
            'application/json': {
              examples: {
                Successful: {
                  value: {
                    type: 'company',
                    company_id: '1',
                    id: '6762f09a1bb69f9f2193bb34',
                    app_id: 'this_is_an_id197_that_should_be_at_least_',
                    name: 'company6',
                    remote_created_at: 1734537370,
                    created_at: 1734537370,
                    updated_at: 1734537370,
                    monthly_spend: 0,
                    session_count: 0,
                    user_count: 1,
                    tags: { type: 'tag.list', tags: [] },
                    segments: { type: 'segment.list', segments: [] },
                    plan: {},
                    custom_attributes: {},
                    notes: {
                      type: 'note.list',
                      data: [],
                      url: '/companies/6762f09a1bb69f9f2193bb34/notes',
                      total_count: 0,
                      has_more: false,
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CompanySchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Bad Request': {
                  value: {
                    type: 'error.list',
                    request_id: '8879ee29-ade4-4b5a-a275-ab1ac531b82a',
                    errors: [{ code: 'parameter_not_found', message: 'company not specified' }],
                  },
                },
                'Contact Company Limit Exceeded': {
                  value: {
                    type: 'error.list',
                    request_id: '9a3d0816-9707-4598-977e-c009ba630148',
                    errors: [
                      {
                        code: 'contact_company_limit_exceeded',
                        message: 'Contact has reached the maximum of 1000 company associations',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '1f187e85-cd9a-4be4-964e-cdbb8c66334a',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '1daf6d3f-99ba-59c7-86f7-5d966270f7d3',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Company Not Found or Contact Not Found',
          content: {
            'application/json': {
              examples: {
                'Company Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '981799ea-f19b-432d-828c-491a3b29ad29',
                    errors: [{ code: 'company_not_found', message: 'Company Not Found' }],
                  },
                },
                'Contact Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '7b1f5e2c-19c8-4c7f-9f0a-6f0a6a0ad3c1',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The unique identifier for the company which is given by Intercom',
            jsonSchemaExamples: ['58a430d35458202d41b1e65b'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:contact_id/companies/:company_id',
    describeRoute({
      summary: 'Detach a contact from a company',
      tags: ['Companies', 'Contacts'],
      operationId: 'detachContactFromACompany',
      description:
        'You can detach a company from a single contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful',
          content: {
            'application/json': {
              examples: {
                Successful: {
                  value: {
                    type: 'company',
                    company_id: '1',
                    id: '6762f0a01bb69f9f2193bb44',
                    app_id: 'this_is_an_id205_that_should_be_at_least_',
                    name: 'company8',
                    remote_created_at: 1734537376,
                    created_at: 1734537376,
                    updated_at: 1734537377,
                    monthly_spend: 0,
                    session_count: 0,
                    user_count: 0,
                    tags: { type: 'tag.list', tags: [] },
                    segments: { type: 'segment.list', segments: [] },
                    plan: {},
                    custom_attributes: {},
                    notes: {
                      type: 'note.list',
                      data: [],
                      url: '/companies/6762f0a01bb69f9f2193bb44/notes',
                      total_count: 0,
                      has_more: false,
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CompanySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '9bc1e0cc-5cc4-412d-8037-57e073375ab0',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '11900fce-9e5c-5d21-84d5-5bcf188287fd',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Company Not Found or Contact Not Found',
          content: {
            'application/json': {
              examples: {
                'Company Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: 'dcfc3465-8a51-4d78-b24c-2f215d48f339',
                    errors: [{ code: 'company_not_found', message: 'Company Not Found' }],
                  },
                },
                'Contact Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: 'b5a1f332-1bf1-44bd-a068-2634244b6051',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ contact_id: Schema.String, company_id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id/notes',
    describeRoute({
      summary: 'List all notes',
      tags: ['Notes', 'Contacts'],
      operationId: 'listNotes',
      description:
        'You can fetch a list of notes that are associated to a contact.\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'note',
                        id: '26',
                        created_at: 1733932587,
                        contact: { type: 'contact', id: '6762f0ab1bb69f9f2193bb60' },
                        author: {
                          type: 'admin',
                          id: '991267581',
                          name: 'Ciaran122 Lee',
                          email: 'admin122@email.com',
                          away_mode_enabled: false,
                          away_mode_reassign: false,
                        },
                        body: '<p>This is a note.</p>',
                      },
                      {
                        type: 'note',
                        id: '25',
                        created_at: 1733846187,
                        contact: { type: 'contact', id: '6762f0ab1bb69f9f2193bb60' },
                        author: {
                          type: 'admin',
                          id: '991267581',
                          name: 'Ciaran122 Lee',
                          email: 'admin122@email.com',
                          away_mode_enabled: false,
                          away_mode_reassign: false,
                        },
                        body: '<p>This is a note.</p>',
                      },
                      {
                        type: 'note',
                        id: '24',
                        created_at: 1733846187,
                        contact: { type: 'contact', id: '6762f0ab1bb69f9f2193bb60' },
                        author: {
                          type: 'admin',
                          id: '991267581',
                          name: 'Ciaran122 Lee',
                          email: 'admin122@email.com',
                          away_mode_enabled: false,
                          away_mode_reassign: false,
                        },
                        body: '<p>This is a note.</p>',
                      },
                    ],
                    total_count: 3,
                    pages: { type: 'pages', next: null, page: 1, per_page: 50, total_pages: 1 },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NoteListSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Page size too big': {
                  value: {
                    type: 'error.list',
                    request_id: '6f3b2d41-7ce9-4a05-91d8-2b74e0c6a93f',
                    errors: [{ code: 'parameter_invalid', message: 'Per Page is too big' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '3a7d90c5-14e6-4b28-bf03-85c1d6e742ab',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '9b5e41a7-0d38-4c6f-a920-7e3f85b14c6d',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '57055cde-3d0d-4c67-b5c9-b20b80340bf0',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/notes',
    describeRoute({
      summary: 'Create a note',
      tags: ['Notes', 'Contacts'],
      operationId: 'createNote',
      description:
        'You can add a note to a single contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'note',
                    id: '31',
                    created_at: 1734537390,
                    contact: { type: 'contact', id: '6762f0ad1bb69f9f2193bb62' },
                    author: {
                      type: 'admin',
                      id: '991267583',
                      name: 'Ciaran124 Lee',
                      email: 'admin124@email.com',
                      away_mode_enabled: false,
                      away_mode_reassign: false,
                    },
                    body: '<p>Hello</p>',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NoteSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Body missing': {
                  value: {
                    type: 'error.list',
                    request_id: 'c40d9e58-1b76-4f23-85a0-7d6c2e914bf3',
                    errors: [{ code: 'parameter_invalid', message: "Body can't be nil" }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '1e68b70f-9c3d-4a51-b48e-20d9f7c536a1',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '74c0a9e3-5d81-4b62-9f07-e3a5861d2c4b',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': {
              examples: {
                'Admin not found': {
                  value: {
                    type: 'error.list',
                    request_id: '168f1bc3-d198-4797-8422-9f93fe8af5ad',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '6f372239-0259-428f-9943-91b8f7a92162',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.String.annotate({
            description: 'The text of the note.',
            jsonSchemaExamples: ['New note'],
          }),
          admin_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of a given admin.',
              jsonSchemaExamples: ['123'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id/segments',
    describeRoute({
      summary: 'List attached segments for contact',
      tags: ['Contacts', 'Segments'],
      operationId: 'listSegmentsForAContact',
      description:
        'You can fetch a list of segments that are associated to a contact.\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'segment',
                        id: '6762f0b21bb69f9f2193bb65',
                        name: 'segment',
                        created_at: 1734537394,
                        updated_at: 1734537394,
                        person_type: 'user',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactSegmentsSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '0273c219-51b7-4938-95d2-19996b2e2734',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'ca383411-d6ac-5db4-9c4d-352b36f69c8d',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '61c119c7-b2f0-4158-8457-fd53e83f936a',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id/subscriptions',
    describeRoute({
      summary: 'List subscriptions for a contact',
      tags: ['Contacts', 'Subscription Types'],
      operationId: 'listSubscriptionsForAContact',
      description:
        "You can fetch a list of subscription types that are attached to a contact. These can be subscriptions that a user has 'opted-in' to or has 'opted-out' from, depending on the subscription type.\nThis will return a list of Subscription Type objects that the contact is associated with.\n\nThe data property will show a combined list of:\n\n  1.Opt-out subscription types that the user has opted-out from.\n  2.Opt-in subscription types that the user has opted-in to receiving.\n\n**Note:** This endpoint only returns subscriptions where the contact has explicitly configured their preference. Subscriptions that are in the default state — where the contact has not made an explicit opt-in or opt-out choice — are not included in the response.\n",
      responses: {
        '200': {
          description: 'Successful',
          content: {
            'application/json': {
              examples: {
                Successful: {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'subscription',
                        id: '91',
                        state: 'live',
                        consent_type: 'opt_out',
                        default_translation: {
                          name: 'Newsletters',
                          description: 'Lorem ipsum dolor sit amet',
                          locale: 'en',
                        },
                        translations: [
                          {
                            name: 'Newsletters',
                            description: 'Lorem ipsum dolor sit amet',
                            locale: 'en',
                          },
                        ],
                        content_types: ['email'],
                      },
                      {
                        type: 'subscription',
                        id: '93',
                        state: 'live',
                        consent_type: 'opt_in',
                        default_translation: {
                          name: 'Newsletters',
                          description: 'Lorem ipsum dolor sit amet',
                          locale: 'en',
                        },
                        translations: [
                          {
                            name: 'Newsletters',
                            description: 'Lorem ipsum dolor sit amet',
                            locale: 'en',
                          },
                        ],
                        content_types: ['sms_message'],
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionTypeListSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '7323b97b-9ba4-4c54-946c-38cecea65b3c',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'c9b793ad-ff39-436c-80c9-db6f24d0d444',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/subscriptions',
    describeRoute({
      summary: 'Add subscription to a contact',
      tags: ['Subscription Types', 'Contacts'],
      operationId: 'attachSubscriptionTypeToContact',
      description:
        'You can add a specific subscription to a contact. In Intercom, we have two different subscription types based on user consent - opt-out and opt-in:\n\n  1.Attaching a contact to an opt-out subscription type will opt that user out from receiving messages related to that subscription type.\n\n  2.Attaching a contact to an opt-in subscription type will opt that user in to receiving messages related to that subscription type.\n\nThis will return a subscription type model for the subscription type that was added to the contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful',
          content: {
            'application/json': {
              examples: {
                Successful: {
                  value: {
                    type: 'subscription',
                    id: '106',
                    state: 'live',
                    consent_type: 'opt_in',
                    default_translation: {
                      name: 'Newsletters',
                      description: 'Lorem ipsum dolor sit amet',
                      locale: 'en',
                    },
                    translations: [
                      {
                        name: 'Newsletters',
                        description: 'Lorem ipsum dolor sit amet',
                        locale: 'en',
                      },
                    ],
                    content_types: ['sms_message'],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionTypeSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'f615465d-fd5f-4d68-8498-389130b897e4',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '82051728-b8a8-5bfd-9f10-71f9a1dc3107',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '0c2871af-abed-4bce-a5c5-77efbe721711',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
                'Resource not found': {
                  value: {
                    type: 'error.list',
                    request_id: '2774db46-34d9-4925-a24d-8203d4a39f65',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The unique identifier for the subscription which is given by Intercom',
            jsonSchemaExamples: ['37846'],
          }),
          consent_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Ignored. Whether the contact is opted in or out is decided by the subscription type's own `consent_type`, not by this value.",
              jsonSchemaExamples: ['opt_in'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:contact_id/subscriptions/:subscription_id',
    describeRoute({
      summary: 'Remove subscription from a contact',
      tags: ['Subscription Types', 'Contacts'],
      operationId: 'detachSubscriptionTypeToContact',
      description:
        'You can remove a specific subscription from a contact. This will\nreturn a subscription type model for the subscription type that was removed\nfrom the contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful',
          content: {
            'application/json': {
              examples: {
                Successful: {
                  value: {
                    type: 'subscription',
                    id: '122',
                    state: 'live',
                    consent_type: 'opt_in',
                    default_translation: {
                      name: 'Newsletters',
                      description: 'Lorem ipsum dolor sit amet',
                      locale: 'en',
                    },
                    translations: [
                      {
                        name: 'Newsletters',
                        description: 'Lorem ipsum dolor sit amet',
                        locale: 'en',
                      },
                    ],
                    content_types: ['sms_message'],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionTypeSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'c7de741d-dc8f-49b1-8cbe-791668ade76c',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '9c562afa-93d0-53d2-bfa4-bb6463fa84ee',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '82b37940-b43f-46ee-a492-11543a317c97',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
                'Resource not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'c18422ca-5454-42af-9e1d-dd92066e6e9d',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ contact_id: Schema.String, subscription_id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id/tags',
    describeRoute({
      summary: 'List tags attached to a contact',
      tags: ['Contacts', 'Tags'],
      operationId: 'listTagsForAContact',
      description: 'You can fetch a list of all tags that are attached to a specific contact.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'tag',
                        id: '80',
                        name: 'Manual tag',
                        applied_at: 1663597223,
                        applied_by: { type: 'admin', id: '456' },
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TagListSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'ca3c5e6e-c743-428b-aa8a-ac371a50cc39',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '302049fb-b8c1-4dc8-a327-a8f6e1923484',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/tags',
    describeRoute({
      summary: 'Add tag to a contact',
      tags: ['Tags', 'Contacts'],
      operationId: 'attachTagToContact',
      description:
        'You can tag a specific contact. This will return a tag object for\nthe tag that was added to the contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'tag',
                    id: '81',
                    name: 'Manual tag',
                    applied_at: 1663597223,
                    applied_by: { type: 'admin', id: '456' },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '9b1c9966-caeb-485a-8419-d707fd472c63',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '42e197b1-6bc2-5504-915d-97e9e59f6c28',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Tag not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'f22a7847-ee33-449f-80c0-707efd295a53',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
                'Tag not found': {
                  value: {
                    type: 'error.list',
                    request_id: '8a3e4f88-ae65-433a-b4eb-46780ffc5402',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The unique identifier for the tag which is given by Intercom',
            jsonSchemaExamples: ['7522907'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:contact_id/tags/:tag_id',
    describeRoute({
      summary: 'Remove tag from a contact',
      tags: ['Tags', 'Contacts'],
      operationId: 'detachTagFromContact',
      description:
        'You can remove tag from a specific contact. This will return a\ntag object for the tag that was removed from the contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'tag',
                    id: '84',
                    name: 'Manual tag',
                    applied_at: 1663597223,
                    applied_by: { type: 'admin', id: '456' },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '491beaa4-a452-4940-85e0-498c0ca5528d',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'c6d0888c-4330-545c-8476-656828fed13d',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Tag not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'b3d41080-5b35-42b8-8584-31e4660d355f',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
                'Tag not found': {
                  value: {
                    type: 'error.list',
                    request_id: '02871f7a-860e-433a-8545-6a73fbbe5e22',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ contact_id: Schema.String, tag_id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/deleted',
    describeRoute({
      summary: 'List deleted contacts',
      tags: ['Contacts'],
      operationId: 'listDeletedContacts',
      description:
        'Fetch a paginated list of the contacts in your workspace that are no longer active,\nso you can recover ones whose `id`, `email`, or `external_id` you no longer have and\nthen permanently delete them. Each entry carries a `status` describing why the contact\nis inactive: `archived`, `blocked`, `merged`, `pending_deletion`, or `permanently_deleted`.\n`merged_into_id` is present only when `status` is `merged`, and `external_id` and `email`\nare `null` for `permanently_deleted` contacts.\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'contact',
                        id: '5ba682d23d7cf92bef87bfd4',
                        external_id: '70',
                        email: 'joe@example.com',
                        role: 'user',
                        status: 'archived',
                        updated_at: 1756636800,
                      },
                      {
                        type: 'contact',
                        id: '5ba682d23d7cf92bef87bfd5',
                        external_id: '71',
                        email: 'jane@example.com',
                        role: 'user',
                        status: 'merged',
                        merged_into_id: '5ba682d23d7cf92bef87bfd9',
                        updated_at: 1756636800,
                      },
                      {
                        type: 'contact',
                        id: '5ba682d23d7cf92bef87bfd6',
                        external_id: null,
                        email: null,
                        role: 'user',
                        status: 'permanently_deleted',
                        updated_at: 1756636800,
                      },
                    ],
                    total_count: 3,
                    pages: { type: 'pages', page: 1, per_page: 10, total_pages: 1 },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DeletedContactListSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Bad Request': {
                  value: {
                    type: 'error.list',
                    request_id: '6a1b2c3d-4e5f-6a7b-8c9d-0e1f2a3b4c5d',
                    errors: [{ code: 'invalid_page', message: 'page must be a positive integer' }],
                  },
                },
                'Invalid per_page': {
                  value: {
                    type: 'error.list',
                    request_id: '7b2c3d4e-5f6a-4b8c-9d0e-1f2a3b4c5d6e',
                    errors: [
                      { code: 'invalid_per_page', message: 'per_page must be a positive integer' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'e097e446-9ae6-44a8-8e13-2bf3008b87ef',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '4cd97183-4b6b-5eb9-a020-439cc6964338',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(150),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          escape_identity: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id',
    describeRoute({
      summary: 'Get a contact',
      tags: ['Contacts'],
      operationId: 'ShowContact',
      description:
        'You can fetch the details of a single contact.\n\n{% admonition type="info" name="Merged contacts return 410 Gone" %}\n  If a contact has been merged into another contact via the Merge endpoint (`POST /contacts/merge`), requesting it by its original ID will return **HTTP 410 Gone** with a `Link` header pointing to the canonical (merged-into) contact.\n\n  **Response headers:**\n  ```\n  Link: </contacts/{canonical_id}>; rel="canonical"\n  ```\n\n  **Response body:**\n  ```json\n  {\n    "type": "error.list",\n    "errors": [{ "code": "contact_merged", "message": "This contact has been merged. See the \'Link\' header for the canonical contact." }]\n  }\n  ```\n\n  The `Link` header contains the path to the final merge target, resolving multi-hop merge chains (up to 3 hops).\n{% /admonition %}\n\nRequires the `read_single_user`, `read_users_companies` or `read_write_users` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'contact',
                    id: '6762f0d01bb69f9f2193bb7d',
                    workspace_id: 'this_is_an_id283_that_should_be_at_least_',
                    external_id: '70',
                    role: 'user',
                    email: 'joe@bloggs.com',
                    email_domain: 'bloggs.com',
                    email_verified: false,
                    phone: null,
                    name: 'Joe Bloggs',
                    avatar: null,
                    owner_id: null,
                    social_profiles: { type: 'list', data: [] },
                    has_hard_bounced: false,
                    marked_email_as_spam: false,
                    unsubscribed_from_emails: false,
                    created_at: 1734537424,
                    updated_at: 1734537424,
                    signed_up_at: 1734537424,
                    last_seen_at: null,
                    last_replied_at: null,
                    last_contacted_at: null,
                    last_email_opened_at: null,
                    last_email_clicked_at: null,
                    language_override: null,
                    browser: null,
                    browser_version: null,
                    browser_language: null,
                    os: null,
                    location: {
                      type: 'location',
                      country: null,
                      region: null,
                      city: null,
                      country_code: null,
                      continent_code: null,
                    },
                    android_app_name: null,
                    android_app_version: null,
                    android_device: null,
                    android_os_version: null,
                    android_sdk_version: null,
                    android_last_seen_at: null,
                    ios_app_name: null,
                    ios_app_version: null,
                    ios_device: null,
                    ios_os_version: null,
                    ios_sdk_version: null,
                    ios_last_seen_at: null,
                    custom_attributes: {},
                    tags: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0d01bb69f9f2193bb7d/tags',
                      total_count: 0,
                      has_more: false,
                    },
                    notes: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0d01bb69f9f2193bb7d/notes',
                      total_count: 0,
                      has_more: false,
                    },
                    companies: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0d01bb69f9f2193bb7d/companies',
                      total_count: 0,
                      has_more: false,
                    },
                    opted_out_subscription_types: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0d01bb69f9f2193bb7d/subscriptions',
                      total_count: 0,
                      has_more: false,
                    },
                    opted_in_subscription_types: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0d01bb69f9f2193bb7d/subscriptions',
                      total_count: 0,
                      has_more: false,
                    },
                    utm_campaign: null,
                    utm_content: null,
                    utm_medium: null,
                    utm_source: null,
                    utm_term: null,
                    referrer: null,
                    sms_consent: false,
                    unsubscribed_from_sms: false,
                    enabled_push_messaging: null,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '45b30bd1-75d2-40cc-bb39-74ac133a2836',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '4beb09b4-d430-59c9-ad44-0708cfbc1825',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '6f4e8d0a-2b5c-4e7f-9a9d-1c0b2f3e4d5a',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '410': {
          description: 'Contact Merged',
          headers: {
            Link: {
              description:
                'Link to the canonical (merged-into) contact. Format: `</contacts/{id}>; rel="canonical"`',
              schema: {
                type: 'string',
                example: '</contacts/6762f0d01bb69f9f2193bb7d>; rel="canonical"',
              },
            },
          },
          content: {
            'application/json': {
              examples: {
                'Contact Merged': {
                  value: {
                    type: 'error.list',
                    request_id: '45b30bd1-75d2-40cc-bb39-74ac133a2836',
                    errors: [
                      {
                        code: 'contact_merged',
                        message:
                          "This contact has been merged. See the 'Link' header for the canonical contact.",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_merge_history: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          escape_identity: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/:contact_id',
    describeRoute({
      summary: 'Update a contact',
      tags: ['Contacts', 'Custom Object Instances'],
      operationId: 'UpdateContact',
      description:
        'You can update an existing contact (ie. user or lead).\n\n{% admonition type="info" %}\n  This endpoint handles both **contact updates** and **custom object associations**.\n\n  See _`update a contact with an association to a custom object instance`_ in the request/response examples to see the custom object association format.\n{% /admonition %}\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'contact',
                    id: '6762f0cd1bb69f9f2193bb7c',
                    workspace_id: 'this_is_an_id279_that_should_be_at_least_',
                    external_id: '70',
                    role: 'user',
                    email: 'joebloggs@intercom.io',
                    email_domain: 'intercom.io',
                    email_verified: false,
                    phone: null,
                    name: 'joe bloggs',
                    avatar: null,
                    owner_id: null,
                    social_profiles: { type: 'list', data: [] },
                    has_hard_bounced: false,
                    marked_email_as_spam: false,
                    unsubscribed_from_emails: false,
                    created_at: 1734537421,
                    updated_at: 1734537422,
                    signed_up_at: 1734537421,
                    last_seen_at: null,
                    last_replied_at: null,
                    last_contacted_at: null,
                    last_email_opened_at: null,
                    last_email_clicked_at: null,
                    language_override: null,
                    browser: null,
                    browser_version: null,
                    browser_language: null,
                    os: null,
                    location: {
                      type: 'location',
                      country: null,
                      region: null,
                      city: null,
                      country_code: null,
                      continent_code: null,
                    },
                    android_app_name: null,
                    android_app_version: null,
                    android_device: null,
                    android_os_version: null,
                    android_sdk_version: null,
                    android_last_seen_at: null,
                    ios_app_name: null,
                    ios_app_version: null,
                    ios_device: null,
                    ios_os_version: null,
                    ios_sdk_version: null,
                    ios_last_seen_at: null,
                    custom_attributes: {},
                    tags: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0cd1bb69f9f2193bb7c/tags',
                      total_count: 0,
                      has_more: false,
                    },
                    notes: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0cd1bb69f9f2193bb7c/notes',
                      total_count: 0,
                      has_more: false,
                    },
                    companies: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0cd1bb69f9f2193bb7c/companies',
                      total_count: 0,
                      has_more: false,
                    },
                    opted_out_subscription_types: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0cd1bb69f9f2193bb7c/subscriptions',
                      total_count: 0,
                      has_more: false,
                    },
                    opted_in_subscription_types: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0cd1bb69f9f2193bb7c/subscriptions',
                      total_count: 0,
                      has_more: false,
                    },
                    utm_campaign: null,
                    utm_content: null,
                    utm_medium: null,
                    utm_source: null,
                    utm_term: null,
                    referrer: null,
                    sms_consent: false,
                    unsubscribed_from_sms: false,
                    enabled_push_messaging: null,
                  },
                },
                'update a contact with an association to a custom object instance': {
                  value: {
                    type: 'contact',
                    id: '6762f0cd1bb69f9f2193bb7c',
                    workspace_id: 'this_is_an_id279_that_should_be_at_least_',
                    external_id: '70',
                    role: 'user',
                    email: 'joebloggs@intercom.io',
                    email_domain: 'intercom.io',
                    email_verified: false,
                    phone: null,
                    name: 'joe bloggs',
                    avatar: null,
                    owner_id: null,
                    social_profiles: { type: 'list', data: [] },
                    has_hard_bounced: false,
                    marked_email_as_spam: false,
                    unsubscribed_from_emails: false,
                    created_at: 1734537421,
                    updated_at: 1734537422,
                    signed_up_at: 1734537421,
                    last_seen_at: null,
                    last_replied_at: null,
                    last_contacted_at: null,
                    last_email_opened_at: null,
                    last_email_clicked_at: null,
                    language_override: null,
                    browser: null,
                    browser_version: null,
                    browser_language: null,
                    os: null,
                    location: {
                      type: 'location',
                      country: null,
                      region: null,
                      city: null,
                      country_code: null,
                      continent_code: null,
                    },
                    android_app_name: null,
                    android_app_version: null,
                    android_device: null,
                    android_os_version: null,
                    android_sdk_version: null,
                    android_last_seen_at: null,
                    ios_app_name: null,
                    ios_app_version: null,
                    ios_device: null,
                    ios_os_version: null,
                    ios_sdk_version: null,
                    ios_last_seen_at: null,
                    custom_attributes: {
                      order: {
                        type: 'Order.list',
                        instances: [
                          {
                            id: '21',
                            external_id: '123',
                            external_created_at: 1392036272,
                            external_updated_at: 1392036272,
                            custom_attributes: { order_number: 'ORDER-12345', total_amount: 99.99 },
                            type: 'Order',
                          },
                        ],
                      },
                    },
                    tags: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0cd1bb69f9f2193bb7c/tags',
                      total_count: 0,
                      has_more: false,
                    },
                    notes: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0cd1bb69f9f2193bb7c/notes',
                      total_count: 0,
                      has_more: false,
                    },
                    companies: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0cd1bb69f9f2193bb7c/companies',
                      total_count: 0,
                      has_more: false,
                    },
                    opted_out_subscription_types: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0cd1bb69f9f2193bb7c/subscriptions',
                      total_count: 0,
                      has_more: false,
                    },
                    opted_in_subscription_types: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0cd1bb69f9f2193bb7c/subscriptions',
                      total_count: 0,
                      has_more: false,
                    },
                    utm_campaign: null,
                    utm_content: null,
                    utm_medium: null,
                    utm_source: null,
                    utm_term: null,
                    referrer: null,
                    sms_consent: false,
                    unsubscribed_from_sms: false,
                    enabled_push_messaging: null,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Invalid timestamp': {
                  value: {
                    type: 'error.list',
                    request_id: '2d0c4b6e-8f1a-4c3d-9e5b-7a6f8d9c0b1e',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          "'signed_up_at' appears to be in milliseconds. Timestamps must be Unix timestamps in seconds.",
                      },
                    ],
                  },
                },
                'Owner not a teammate': {
                  value: {
                    type: 'error.list',
                    request_id: '3e1d5c7f-9a2b-4d4e-8f6c-8b7a9e0d1c2f',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'The owner specified is not a member of the app',
                      },
                    ],
                  },
                },
                'Custom attribute does not exist': {
                  value: {
                    type: 'error.list',
                    request_id: '4f2e6d8a-0b3c-4e5f-9a7d-9c8b0f1e2d3a',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: "Custom attribute 'plan_tier' does not exist",
                      },
                    ],
                  },
                },
                'Invalid custom attributes': {
                  value: {
                    type: 'error.list',
                    request_id: '5a3f7e9b-1c4d-4f6a-8b8e-0d9c1a2f3e4b',
                    errors: [
                      {
                        code: 'nested_custom_attributes',
                        message: "'custom_attributes' must be an object",
                      },
                    ],
                  },
                },
                "User can't become a lead": {
                  value: {
                    type: 'error.list',
                    request_id: '8e4c2a6f-3b7d-4e9a-a1c5-6f0d2b8e4a37',
                    errors: [
                      {
                        code: 'client_error',
                        message: "Contact with user role can't be converted to a lead",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '89ce96d9-aae9-4eec-ace2-d68cc4f74879',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '186669b6-de99-567c-91ac-c5d9e513b0a6',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '6b4a8f0c-2d5e-4a7b-9c9f-1e0d2b3a4f5c',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              examples: {
                'Invalid email': {
                  value: {
                    type: 'error.list',
                    request_id: '7c5b9a1d-3e6f-4b8c-8d0a-2f1e3c4b5a6d',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: "'email' is not a valid email address.",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_merge_history: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Union([UpdateContactRequestSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:contact_id',
    describeRoute({
      summary: 'Delete a contact',
      tags: ['Contacts'],
      operationId: 'DeleteContact',
      description:
        'You can delete a single contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactDeletedSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'a947b2f0-23d3-419d-9ec4-cdd191cea676',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '4631d568-2a95-5889-81c9-f779723578c9',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '8b6a0f2c-4d7e-4a9b-9c1f-3e2d4b5a6f7c',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/merge',
    describeRoute({
      summary: 'Merge a lead and a user',
      tags: ['Contacts'],
      operationId: 'MergeContact',
      description:
        'You can merge a contact with a `role` of `lead` into a contact with a `role` of `user`.\n\n{% admonition type="warning" name="Merged contacts are not retrievable via the API" %}\n  Once a merge is completed, the source contact (`from`) is permanently removed from the active contact list. This means:\n  - **GET /contacts/{id}** — Requesting the source contact by its original ID returns `410 Gone` with a `Link` header pointing to the contact it was merged into. See [Get a contact](/docs/references/rest-api/api.intercom.io/contacts/showcontact).\n  - **POST /contacts/search** — The source contact will not appear in search results, including queries filtered by `updated_at`.\n  - **GET /contacts** — The source contact will not appear in list results.\n\n  Only the target contact (`into`) remains accessible. If your application stores contact IDs, update them to use the target contact\'s ID after a merge.\n{% /admonition %}\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'contact',
                    id: '6762f0d51bb69f9f2193bb80',
                    workspace_id: 'this_is_an_id291_that_should_be_at_least_',
                    external_id: '70',
                    role: 'user',
                    email: 'joe@bloggs.com',
                    email_domain: 'bloggs.com',
                    email_verified: false,
                    phone: null,
                    name: 'Joe Bloggs',
                    avatar: null,
                    owner_id: null,
                    social_profiles: { type: 'list', data: [] },
                    has_hard_bounced: false,
                    marked_email_as_spam: false,
                    unsubscribed_from_emails: false,
                    created_at: 1734537429,
                    updated_at: 1734537430,
                    signed_up_at: 1734537429,
                    last_seen_at: null,
                    last_replied_at: null,
                    last_contacted_at: null,
                    last_email_opened_at: null,
                    last_email_clicked_at: null,
                    language_override: null,
                    browser: null,
                    browser_version: null,
                    browser_language: null,
                    os: null,
                    location: {
                      type: 'location',
                      country: null,
                      region: null,
                      city: null,
                      country_code: null,
                      continent_code: null,
                    },
                    android_app_name: null,
                    android_app_version: null,
                    android_device: null,
                    android_os_version: null,
                    android_sdk_version: null,
                    android_last_seen_at: null,
                    ios_app_name: null,
                    ios_app_version: null,
                    ios_device: null,
                    ios_os_version: null,
                    ios_sdk_version: null,
                    ios_last_seen_at: null,
                    custom_attributes: {},
                    tags: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0d51bb69f9f2193bb80/tags',
                      total_count: 0,
                      has_more: false,
                    },
                    notes: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0d51bb69f9f2193bb80/notes',
                      total_count: 0,
                      has_more: false,
                    },
                    companies: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0d51bb69f9f2193bb80/companies',
                      total_count: 0,
                      has_more: false,
                    },
                    opted_out_subscription_types: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0d51bb69f9f2193bb80/subscriptions',
                      total_count: 0,
                      has_more: false,
                    },
                    opted_in_subscription_types: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0d51bb69f9f2193bb80/subscriptions',
                      total_count: 0,
                      has_more: false,
                    },
                    utm_campaign: null,
                    utm_content: null,
                    utm_medium: null,
                    utm_source: null,
                    utm_term: null,
                    referrer: null,
                    sms_consent: false,
                    unsubscribed_from_sms: false,
                    enabled_push_messaging: null,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Not a duplicate': {
                  value: {
                    type: 'error.list',
                    errors: [
                      {
                        code: 'invalid_merge',
                        message:
                          'Contacts can only be merged when they are duplicates (matching email or phone). Pass skip_duplicate_validation=true to override this check.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'ff328c7c-6140-48eb-84dd-bb8960b66cd0',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '3a3f8861-b1ec-52f1-856e-b1b9bb28275c',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '9c7b1a3d-5e8f-4b0c-8d2a-4f3e5c6b7a8d',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Merge in progress',
          content: {
            'application/json': {
              examples: {
                'Merge in progress': {
                  value: {
                    type: 'error.list',
                    request_id: '0d8c2b4e-6f9a-4c1d-9e3b-5a4f6d7c8b9e',
                    errors: [
                      {
                        code: 'merge_in_progress',
                        message:
                          'Merge already in progress for one of these contacts. Please retry shortly.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_merge_history: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MergeContactsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/merge/preview',
    describeRoute({
      summary: 'Preview a contact merge',
      tags: ['Contacts'],
      operationId: 'PreviewMergeContact',
      description:
        "Preview the result of merging one contact into another without applying the merge. This is a read-only dry run: it reports whether the merge is allowed and, if so, exactly what would change, **without modifying any data**.\n\nSend the same `from` and `into` contact IDs you would pass to [Merge two contacts](/docs/references/rest-api/api.intercom.io/contacts/mergecontact). You can merge a contact with a `role` of `lead` into a contact with a `role` of `user`. You can optionally pass `custom_attribute_names` to include specific custom attributes in the previewed attribute changes.\n\n- When `allowed` is `true`, the response contains a `summary`: every attribute change (with the resulting value on the surviving contact) and, for each object type, two counts — `from`, how many are on the source contact and would move to the destination, and `into`, how many the destination already has. Counts are reported for conversations, tickets, phone calls, notes, and tags. `conversations` counts non-ticket conversations only; tickets are reported separately under `tickets`, and `phone_calls` is present only for phone-channel merges.\n- When `allowed` is `false`, the response contains `reasons`. Each reason has a stable `code` you can branch on and a human-readable `message` you can display.\n\n{% admonition type=\"warning\" name=\"Previewing non-duplicate contacts\" %}\nBy default a merge requires the two contacts to share an identifier (email or phone). Set `skip_duplicate_validation` to `true` to preview a merge of contacts that don't, the same rule the merge endpoint enforces.\n{% /admonition %}\n\nWhen `allowed` is `false`, `reasons[].code` is one of:\n\n| code | meaning |\n| --- | --- |\n| `source_same_as_target` | The source contact (`from`) and the destination contact (`into`) are the same contact. A contact can't be merged into itself. |\n| `invalid_merge_role_pair` | The `from`/`into` roles aren't mergeable. `into` must be a user. |\n| `no_shared_identifier` | The contacts share no email or phone. The source's phone also counts as shared when it matches the destination's WhatsApp number. Set `skip_duplicate_validation` to preview anyway. |\n| `facebook_user` | Facebook contacts can't be merged. |\n| `external_lead_channel_not_allowed` | The source is an external-channel lead that isn't eligible for merging. |\n| `mailing_list` | Contacts created from a mailing list can't be merged. |\n| `whatsapp_data_cannot_be_merged` | The WhatsApp number on the source contact can't be reassigned to the destination. |\n| `telegram_data_cannot_be_merged` | The Telegram sender on the source contact can't be reassigned to the destination. |\n| `ms_teams_data_cannot_be_merged` | The destination contact already has a Microsoft Teams sender for the same team as the source contact, so the source's sender can't be reassigned to it. |\n| `phone_data_cannot_be_merged` | The phone data on the source contact can't be reassigned to the destination. |\n\nRequires the `read_write_users` OAuth scope.\n",
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                allowed: {
                  summary: 'Merge allowed',
                  value: {
                    allowed: true,
                    summary: {
                      attribute_changes: {
                        attributes: [
                          {
                            field: 'name',
                            outcome: 'adopted',
                            from_value: 'Jo',
                            new_into_value: 'Jo',
                          },
                          {
                            field: 'companies',
                            outcome: 'merged',
                            from_value: ['Beta'],
                            into_value: ['Acme'],
                            new_into_value: ['Acme', 'Beta'],
                          },
                          {
                            field: 'phone',
                            outcome: 'discarded',
                            from_value: '+1555',
                            into_value: '+1999',
                            new_into_value: '+1999',
                          },
                        ],
                        total_count: 3,
                      },
                      reassignments: {
                        conversations: { from: 12, into: 5 },
                        tickets: { from: 2, into: 1 },
                        phone_calls: { from: 1, into: 0 },
                        tags: { from: 3, into: 4 },
                        notes: { from: 2, into: 6 },
                      },
                    },
                  },
                },
                blocked: {
                  summary: 'Merge not allowed',
                  value: {
                    allowed: false,
                    reasons: [
                      {
                        code: 'no_shared_identifier',
                        message:
                          "These contacts don't share a common identifier (email, phone, or external ID), so they aren't recognised as duplicates. Set skip_duplicate_validation to true to preview the merge anyway.",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(MergePreviewResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'ff328c7c-6140-48eb-84dd-bb8960b66cd0',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '5216a8fb-f031-5110-b19d-30868b50e550',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '1e9d3c5f-7a0b-4d2e-8f4c-6b5a7e8d9c0f',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MergePreviewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/search',
    describeRoute({
      summary: 'Search contacts',
      tags: ['Contacts'],
      operationId: 'SearchContacts',
      description:
        'You can search for multiple contacts by the value of their attributes in order to fetch exactly who you want.\n\nTo search for contacts, you need to send a `POST` request to `https://api.intercom.io/contacts/search`.\n\nThis will accept a query object in the body which will define your filters in order to search for contacts.\n\n{% admonition type="warning" name="Optimizing search queries" %}\n  Search queries can be complex, so optimizing them can help the performance of your search.\n  Use the `AND` and `OR` operators to combine multiple filters to get the exact results you need and utilize\n  pagination to limit the number of results returned. The default is `50` results per page.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#example-search-conversations-request) for more details on how to use the `starting_after` param.\n{% /admonition %}\n### Merged Contacts\n\nContacts that have been merged (via POST /contacts/merge) are excluded from search results. If a contact was recently merged into another, it will no longer appear in queries filtered by `updated_at` or any other field. Only the target contact from the merge remains searchable.\n\n### Contact Creation Delay\n\nIf a contact has recently been created, there is a possibility that it will not yet be available when searching. This means that it may not appear in the response. This delay can take a few minutes. If you need to be instantly notified it is recommended to use webhooks and iterate to see if they match your search filters.\n\n### Nesting & Limitations\n\nYou can nest these filters in order to get even more granular insights that pinpoint exactly what you need. Example: (1 OR 2) AND (3 OR 4).\nThere are some limitations to the amount of multiple\'s there can be:\n* There\'s a limit of max 2 nested filters\n* There\'s a limit of max 15 filters for each AND or OR group\n* There\'s a limit of max 15 values in an `IN` or `NIN` array\n* `pagination.per_page` must be between 1 and 150\n\n### Searching for Timestamp Fields\n\nStandard timestamp fields and Date custom attributes behave differently.\n\n**Standard timestamp fields** (`created_at`, `updated_at`, `last_seen_at` etc.) are filtered on the exact second, in UTC. `=` matches only Contacts whose value is that exact second, and `>`, `<`, `>=` and `<=` compare against the exact instant you pass - the value is not rounded or truncated. These fields report a type of `datetime` on the Data Attributes endpoint. Note that `!=` also matches Contacts with no value set for the field.\n\n**Date custom attributes** are matched by calendar day, and the day boundary is always UTC regardless of your workspace\'s timezone. `=` matches the whole UTC day, `>` matches from the start of the *next* UTC day, and `<` matches everything before the start of that day. The `!=`, `>=`, `<=`, `IN` and `NIN` operators are not supported on these fields and return an error.\n\n**Example.** Searching for `created_at` greater than `1577869200` (January 1st, 2020 9:00 AM UTC) returns Contacts created after that exact instant. Passing the same value for a Date custom attribute truncates it to `1577836800` (January 1st, 2020 12:00 AM UTC), so those results begin from January 2nd, 2020 12:00 AM UTC.\n\nOnly search queries behave this way. Responses always carry the full UNIX timestamp, and sorting uses the full value.\n\n### Accepted Fields\n\nMost key listed as part of the Contacts Model are searchable, whether writeable or not. The value you search for has to match the accepted type, otherwise the query will fail (ie. as `created_at` accepts a date, the `value` cannot be a string such as `"foorbar"`).\n\n| Field                              | Type                           |\n| ---------------------------------- | ------------------------------ |\n| id                                 | String                         |\n| role                               | String<br>Accepts user or lead; contact is treated as lead |\n| name                               | String                         |\n| avatar                             | String                         |\n| owner_id                           | Integer                        |\n| email                              | String                         |\n| email_domain                       | String                         |\n| phone                              | String                         |\n| external_id                        | String                         |\n| created_at                         | Datetime (Unix timestamp in seconds) |\n| signed_up_at                       | Datetime (Unix timestamp in seconds) |\n| updated_at                         | Datetime (Unix timestamp in seconds) |\n| last_seen_at                       | Datetime (Unix timestamp in seconds) |\n| last_contacted_at                  | Datetime (Unix timestamp in seconds) |\n| last_replied_at                    | Datetime (Unix timestamp in seconds) |\n| last_email_opened_at               | Datetime (Unix timestamp in seconds) |\n| last_email_clicked_at              | Datetime (Unix timestamp in seconds) |\n| language_override                  | String                         |\n| browser                            | String                         |\n| browser_version                    | String                         |\n| browser_language                   | String                         |\n| os                                 | String                         |\n| location.country                   | String                         |\n| location.region                    | String                         |\n| location.city                      | String                         |\n| unsubscribed_from_emails           | Boolean                        |\n| marked_email_as_spam               | Boolean                        |\n| has_hard_bounced                   | Boolean                        |\n| phone_country                      | String                         |\n| slack_email                        | String                         |\n| fin_qualification_status           | String                         |\n| whatsapp_number                    | String<br>Only on workspaces with the WhatsApp integration |\n| ios_last_seen_at                   | Datetime (Unix timestamp in seconds) |\n| ios_app_version                    | String                         |\n| ios_device                         | String                         |\n| ios_os_version                     | String                         |\n| ios_app_name                       | String                         |\n| ios_sdk_version                    | String                         |\n| android_last_seen_at               | Datetime (Unix timestamp in seconds) |\n| android_app_version                | String                         |\n| android_device                     | String                         |\n| android_os_version                 | String                         |\n| android_app_name                   | String                         |\n| android_sdk_version                | String                         |\n| enabled_push_messaging             | Boolean                        |\n| segment_id                         | String                         |\n| tag_id                             | String                         |\n| custom_attributes.{attribute_name} | Matches the attribute\'s own type<br>(String, Integer, Float, Boolean or Date) |\n\nThe `ios_*` fields other than `ios_app_name` are searchable only once your workspace has been set up for the Intercom iOS SDK or has received a request from it, and the `android_*` fields other than `android_app_name` only once the same is true for the Android SDK. `enabled_push_messaging` needs either. Until then, they return an `invalid_field` error.\n\n### Accepted Operators\n\n{% admonition type="warning" name="Operators not supported on Date custom attributes" %}\n  Date custom attributes do not support the `!=`, `>=`, or `<=` operators. Using them returns a `422` error. Standard timestamp fields (`created_at`, `updated_at` etc.) do support these operators, and are filtered on the exact second.\n{% /admonition %}\n\nThe table below shows the operators you can use to define how you want to search for the value. The operator should be put in as a string (`"="`). Which operators are valid depends on the field\'s type - see the "Valid Types" column below. Searching by `tag_id` or `segment_id` supports only the `=` and `!=` operators, with a single ID string as the value.\n\nA `null` value is accepted only with `=` (matches Contacts with no value set) and `!=` (matches Contacts with any value set). An array value is accepted only with `IN` and `NIN`. String values must be shorter than 256 characters.\n\n| Operator | Valid Types                        | Description                                                            |\n| :------- | :---------------------------------- | :----------------------------------------------------------------------|\n| =        | All                                  | Equals                                                                  |\n| !=       | All except Date                      | Doesn\'t Equal<br>Also matches Contacts with no value set                |\n| IN       | All except Date, Datetime, tag_id and segment_id | In<br>Shortcut for `OR` queries<br>Values must be in Array              |\n| NIN      | All except Date, Datetime, tag_id and segment_id | Not In<br>Shortcut for `OR !` queries<br>Values must be in Array        |\n| >        | Integer<br>Float<br>Datetime<br>Date | Greater than<br>On Date custom attributes, matches from the start of the next day |\n| <        | Integer<br>Float<br>Datetime<br>Date | Lower than<br>On Date custom attributes, matches before the start of the day |\n| >=       | Integer<br>Float<br>Datetime         | Greater than or equal to<br>Not supported on Date custom attributes    |\n| <=       | Integer<br>Float<br>Datetime         | Lower than or equal to<br>Not supported on Date custom attributes      |\n| ~        | String                               | Contains                                                                |\n| !~       | String                               | Doesn\'t Contain                                                         |\n| ^        | String                               | Starts With                                                             |\n| $        | String                               | Ends With                                                               |\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    data: [],
                    total_count: 0,
                    pages: { type: 'pages', page: 1, per_page: 5, total_pages: 0 },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactListSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Invalid sort order': {
                  value: {
                    type: 'error.list',
                    request_id: '8d6c1f0a-3b2e-4a17-9c5d-1f0e2a3b4c5d',
                    errors: [
                      {
                        code: 'invalid_sort_order',
                        message: "Invalid sort order 'desc'. Must be one of: ascending, descending",
                      },
                    ],
                  },
                },
                'Invalid field': {
                  value: {
                    type: 'error.list',
                    request_id: '3a7e2c91-5d4b-4f08-a6c3-9e1b7d2f4a60',
                    errors: [
                      {
                        code: 'invalid_field',
                        message: 'custom_attributes.plan_tier is not a valid search field',
                      },
                    ],
                  },
                },
                'Invalid operator': {
                  value: {
                    type: 'error.list',
                    request_id: '6b2f9d14-8e3a-4c57-b1d0-2a9c5e7f3b81',
                    errors: [
                      { code: 'invalid_operator', message: 'email does not support operator: >' },
                    ],
                  },
                },
                'Invalid value': {
                  value: {
                    type: 'error.list',
                    request_id: '9c4a1e73-2b6d-4e98-a5f2-7d3b8c1e6a24',
                    errors: [
                      {
                        code: 'invalid_value',
                        message:
                          'Number of elements in composite query is greater than 15, please try again with a smaller list',
                      },
                    ],
                  },
                },
                'Invalid query': {
                  value: {
                    type: 'error.list',
                    request_id: '1d8b5f26-7c3e-4a19-b2e4-5f6a9d0c8b37',
                    errors: [
                      { code: 'invalid_query', message: 'Query body must contain a query hash' },
                    ],
                  },
                },
                'Query nested too deeply': {
                  value: {
                    type: 'error.list',
                    request_id: '4e9c2a58-1f7b-4d36-8a0e-3b5d7c9f1e42',
                    errors: [{ code: 'invalid_values', message: 'Value depth exceeds 2 items' }],
                  },
                },
                'Invalid per_page': {
                  value: {
                    type: 'error.list',
                    request_id: '7f3d6b09-4a2c-4e85-9b1f-8c0e2d5a7b63',
                    errors: [
                      {
                        code: 'invalid_per_page',
                        message: 'per_page must be an integer between 0 and 150',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'f0dc95f1-9e46-4e8d-8150-89365c2c5195',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '648d4d57-2aa4-530b-909f-aad2c59197fe',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unsupported operator on a Date custom attribute',
          content: {
            'application/json': {
              examples: {
                'Unsupported date comparison': {
                  value: {
                    type: 'error.list',
                    request_id: '2c5e8a17-9d3f-4b60-a7c4-1e8f3b6d9a05',
                    errors: [
                      {
                        code: 'data_invalid',
                        message: "Date predicate doesn't support comparison type :ne",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_merge_history: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          escape_identity: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ContactSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/activities',
    describeRoute({
      summary: 'List all contact activities',
      tags: ['Contacts'],
      operationId: 'ListContactActivities',
      description:
        'You can fetch a list of contact activity events for your workspace, such as when contacts are created, role updated, merged, or deleted. Events are returned oldest first.\n\nIf the activity store can\'t be read, this endpoint returns `200` with an empty `data` array and no `pages.next`, the same response as when there are no new events.\n\n{% admonition type="warning" name="Pagination" %}\n  You can use pagination to limit the number of results returned. The default is `50` results per page, with a maximum of `150`.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#pagination-for-list-apis) for more details on how to use the `starting_after` param.\n{% /admonition %}\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'contact_activity',
                        id: '1717000000000.0000a1',
                        event_type: 'contact.created',
                        contact_id: '6329bd9ffe4e2e91dc5d6a1e',
                        external_id: 'user-42',
                        role: 'lead',
                        created_at: 1717000000,
                      },
                      {
                        type: 'contact_activity',
                        id: '1717000100000.0000b2',
                        event_type: 'contact.role_updated',
                        contact_id: '6329bd9ffe4e2e91dc5d6a1e',
                        external_id: 'user-42',
                        role: 'user',
                        created_at: 1717000100,
                      },
                      {
                        type: 'contact_activity',
                        id: '1717000200000.0000c3',
                        event_type: 'contact.merged',
                        contact_id: '6329bd9ffe4e2e91dc5d6a1e',
                        external_id: 'user-42',
                        role: 'user',
                        merge_source_id: '5f7f0d217c3f2e001a4e8b12',
                        merge_target_id: '6329bd9ffe4e2e91dc5d6a1e',
                        created_at: 1717000200,
                      },
                      {
                        type: 'contact_activity',
                        id: '1717000300000.0000d4',
                        event_type: 'contact.merge_failed',
                        contact_id: '5f7f0d217c3f2e001a4e8b12',
                        merge_source_id: '5f7f0d217c3f2e001a4e8b12',
                        merge_target_id: '6329bd9ffe4e2e91dc5d6a1e',
                        failure_reason: "Merge source_user cannot have role='user_role'",
                        created_at: 1717000300,
                      },
                      {
                        type: 'contact_activity',
                        id: '1717000400000.0000e5',
                        event_type: 'contact.deleted',
                        contact_id: '6329bd9ffe4e2e91dc5d6a1e',
                        role: 'user',
                        created_at: 1717000400,
                      },
                    ],
                    pages: {
                      type: 'pages',
                      per_page: 5,
                      next: { starting_after: '1717000400000.0000e5' },
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactActivityListSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Invalid per_page': {
                  value: {
                    type: 'error.list',
                    request_id: '5a1c7e39-6b2d-4f84-9e0a-3c8d1f5b7a26',
                    errors: [
                      { code: 'invalid_per_page', message: 'per_page must be a positive integer' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'e097e446-9ae6-44a8-8e13-2bf3008b87ef',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '3aa05fbd-7443-55e1-9b80-7766454b008d',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(150),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          starting_after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts',
    describeRoute({
      summary: 'List all contacts',
      tags: ['Contacts'],
      operationId: 'ListContacts',
      description:
        'You can fetch a list of all contacts (ie. users or leads) in your workspace.\n{% admonition type="info" name="Merged contacts" %}\n  Contacts that have been merged (via POST /contacts/merge) will not appear in list results. Only the target contact from the merge remains accessible.\n{% /admonition %}\n{% admonition type="warning" name="Pagination" %}\n  You can use pagination to limit the number of results returned. The default is `10` results per page, with a maximum of `150`.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#pagination-for-list-apis) for more details on how to use the `starting_after` param.\n{% /admonition %}\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    data: [],
                    total_count: 0,
                    pages: { type: 'pages', page: 1, per_page: 10, total_pages: 0 },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactListSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Invalid per_page': {
                  value: {
                    type: 'error.list',
                    request_id: '0b6e3d82-5f1a-4c97-a2d8-6e9f4b1c3a75',
                    errors: [
                      { code: 'invalid_per_page', message: 'per_page must be a positive integer' },
                    ],
                  },
                },
                'Invalid starting_after': {
                  value: {
                    type: 'error.list',
                    request_id: '8e2a4c61-3d7f-4b05-9c1e-5a8b2f6d0e94',
                    errors: [
                      {
                        code: 'client_error',
                        message:
                          'Invalid starting_after param. Please try again using a starting_after value from a paginated response',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'e097e446-9ae6-44a8-8e13-2bf3008b87ef',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'e3b9f9b0-51d9-5926-bca5-4f5b6c9a3e5c',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_merge_history: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          escape_identity: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(150),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          starting_after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts',
    describeRoute({
      summary: 'Create contact',
      tags: ['Contacts'],
      operationId: 'CreateContact',
      description:
        'You can create a new contact (ie. user or lead).\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'contact',
                    id: '6762f0dd1bb69f9f2193bb83',
                    workspace_id: 'this_is_an_id303_that_should_be_at_least_',
                    external_id: null,
                    role: 'user',
                    email: 'joebloggs@intercom.io',
                    email_domain: 'intercom.io',
                    email_verified: false,
                    phone: null,
                    name: null,
                    avatar: null,
                    owner_id: null,
                    social_profiles: { type: 'list', data: [] },
                    has_hard_bounced: false,
                    marked_email_as_spam: false,
                    unsubscribed_from_emails: false,
                    created_at: 1734537437,
                    updated_at: 1734537437,
                    signed_up_at: null,
                    last_seen_at: null,
                    last_replied_at: null,
                    last_contacted_at: null,
                    last_email_opened_at: null,
                    last_email_clicked_at: null,
                    language_override: null,
                    browser: null,
                    browser_version: null,
                    browser_language: null,
                    os: null,
                    location: {
                      type: 'location',
                      country: null,
                      region: null,
                      city: null,
                      country_code: null,
                      continent_code: null,
                    },
                    android_app_name: null,
                    android_app_version: null,
                    android_device: null,
                    android_os_version: null,
                    android_sdk_version: null,
                    android_last_seen_at: null,
                    ios_app_name: null,
                    ios_app_version: null,
                    ios_device: null,
                    ios_os_version: null,
                    ios_sdk_version: null,
                    ios_last_seen_at: null,
                    custom_attributes: {},
                    tags: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0dd1bb69f9f2193bb83/tags',
                      total_count: 0,
                      has_more: false,
                    },
                    notes: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0dd1bb69f9f2193bb83/notes',
                      total_count: 0,
                      has_more: false,
                    },
                    companies: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0dd1bb69f9f2193bb83/companies',
                      total_count: 0,
                      has_more: false,
                    },
                    opted_out_subscription_types: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0dd1bb69f9f2193bb83/subscriptions',
                      total_count: 0,
                      has_more: false,
                    },
                    opted_in_subscription_types: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0dd1bb69f9f2193bb83/subscriptions',
                      total_count: 0,
                      has_more: false,
                    },
                    utm_campaign: null,
                    utm_content: null,
                    utm_medium: null,
                    utm_source: null,
                    utm_term: null,
                    referrer: null,
                    sms_consent: false,
                    unsubscribed_from_sms: false,
                    enabled_push_messaging: null,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Invalid timestamp': {
                  value: {
                    type: 'error.list',
                    request_id: '9d3b7f15-2c8e-4a61-b4d9-0e5f2a7c1b38',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          "'signed_up_at' appears to be in milliseconds. Timestamps must be Unix timestamps in seconds.",
                      },
                    ],
                  },
                },
                'Owner not a teammate': {
                  value: {
                    type: 'error.list',
                    request_id: '1e4c8a26-3d9f-4b72-a5e0-7f6a3b8d2c49',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'The owner specified is not a member of the app',
                      },
                    ],
                  },
                },
                'Custom attribute does not exist': {
                  value: {
                    type: 'error.list',
                    request_id: '2f5d9b37-4e0a-4c83-b6f1-8a7b4c9e3d50',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: "Custom attribute 'plan_tier' does not exist",
                      },
                    ],
                  },
                },
                'Invalid custom attributes': {
                  value: {
                    type: 'error.list',
                    request_id: '3a6e0c48-5f1b-4d94-87a2-9b8c5d0f4e61',
                    errors: [
                      {
                        code: 'nested_custom_attributes',
                        message: "'custom_attributes' must be an object",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'ff2353d3-d3d6-4f20-8268-847869d01e73',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'ae05b405-0bc7-5a7f-b519-0bcb15655216',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Contact already exists',
          content: {
            'application/json': {
              examples: {
                'Contact already exists': {
                  value: {
                    type: 'error.list',
                    request_id: '4b7f1d59-6a2c-4ea5-98b3-0c9d6e1a5f72',
                    errors: [
                      {
                        code: 'conflict',
                        message:
                          'A contact matching those details already exists with id=6762f0dd1bb69f9f2193bb83',
                      },
                    ],
                  },
                },
                'Archived contact already exists': {
                  value: {
                    type: 'error.list',
                    request_id: '5c8a2e6a-7b3d-4fb6-89c4-1d0e7f2b6a83',
                    errors: [
                      {
                        code: 'conflict',
                        message:
                          'An archived contact matching those details already exists with id=6762f0dd1bb69f9f2193bb83',
                      },
                    ],
                  },
                },
                'Multiple matching contacts': {
                  value: {
                    type: 'error.list',
                    request_id: '2d7b9e41-6c3a-4f08-b5d2-9a1e7c4f0b63',
                    errors: [
                      {
                        code: 'conflict',
                        message:
                          'Multiple contacts matching those details already exists with id= email=joe@example.com',
                      },
                    ],
                  },
                },
                'Contact created at the same time': {
                  value: {
                    type: 'error.list',
                    request_id: '6f1a3c8e-9d2b-4a75-8e40-b3c6d1f9a082',
                    errors: [
                      {
                        code: 'conflict',
                        message: 'A contact matching those details already exists',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              examples: {
                'Invalid email': {
                  value: {
                    type: 'error.list',
                    request_id: '6d9b3f7b-8c4e-4ac7-9ad5-2e1f8a3c7b94',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: "'email' is not a valid email address.",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateContactRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/find_by_external_id/:external_id',
    describeRoute({
      summary: 'Get a contact by External ID',
      tags: ['Contacts'],
      operationId: 'ShowContactByExternalId',
      description:
        'You can fetch the details of a single contact by external ID. Note that this endpoint only supports users and not leads.\n\n{% admonition type="info" name="Merged contacts return 410 Gone" %}\n  If the contact with this external ID has been merged into another contact, the API returns **HTTP 410 Gone** with a `Link` header pointing to the canonical (merged-into) contact. See `GET /contacts/{id}` for details on the response format.\n{% /admonition %}\n\nRequires the `read_single_user`, `read_users_companies` or `read_write_users` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'contact',
                    id: '6762f0df1bb69f9f2193bb84',
                    workspace_id: 'this_is_an_id307_that_should_be_at_least_',
                    external_id: '70',
                    role: 'user',
                    email: 'joe@bloggs.com',
                    email_domain: 'bloggs.com',
                    email_verified: false,
                    phone: null,
                    name: 'Joe Bloggs',
                    avatar: null,
                    owner_id: null,
                    social_profiles: { type: 'list', data: [] },
                    has_hard_bounced: false,
                    marked_email_as_spam: false,
                    unsubscribed_from_emails: false,
                    created_at: 1734537439,
                    updated_at: 1734537439,
                    signed_up_at: 1734537439,
                    last_seen_at: null,
                    last_replied_at: null,
                    last_contacted_at: null,
                    last_email_opened_at: null,
                    last_email_clicked_at: null,
                    language_override: null,
                    browser: null,
                    browser_version: null,
                    browser_language: null,
                    os: null,
                    location: {
                      type: 'location',
                      country: null,
                      region: null,
                      city: null,
                      country_code: null,
                      continent_code: null,
                    },
                    android_app_name: null,
                    android_app_version: null,
                    android_device: null,
                    android_os_version: null,
                    android_sdk_version: null,
                    android_last_seen_at: null,
                    ios_app_name: null,
                    ios_app_version: null,
                    ios_device: null,
                    ios_os_version: null,
                    ios_sdk_version: null,
                    ios_last_seen_at: null,
                    custom_attributes: {},
                    tags: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0df1bb69f9f2193bb84/tags',
                      total_count: 0,
                      has_more: false,
                    },
                    notes: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0df1bb69f9f2193bb84/notes',
                      total_count: 0,
                      has_more: false,
                    },
                    companies: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0df1bb69f9f2193bb84/companies',
                      total_count: 0,
                      has_more: false,
                    },
                    opted_out_subscription_types: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0df1bb69f9f2193bb84/subscriptions',
                      total_count: 0,
                      has_more: false,
                    },
                    opted_in_subscription_types: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f0df1bb69f9f2193bb84/subscriptions',
                      total_count: 0,
                      has_more: false,
                    },
                    utm_campaign: null,
                    utm_content: null,
                    utm_medium: null,
                    utm_source: null,
                    utm_term: null,
                    referrer: null,
                    sms_consent: false,
                    unsubscribed_from_sms: false,
                    enabled_push_messaging: null,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '1fb28be7-cda6-4029-b4da-447ef61cb61a',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'c3ae8c73-bd9a-5a00-b68c-fc7c932d59a8',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '7a5f9e1b-3c6d-4f8a-8b0e-2d1c3a4f5e6b',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '410': {
          description: 'Contact Merged',
          headers: {
            Link: {
              description:
                'Link to the canonical (merged-into) contact. Format: `</contacts/{id}>; rel="canonical"`',
              schema: {
                type: 'string',
                example: '</contacts/6762f0df1bb69f9f2193bb84>; rel="canonical"',
              },
            },
          },
          content: {
            'application/json': {
              examples: {
                'Contact Merged': {
                  value: {
                    type: 'error.list',
                    request_id: '1fb28be7-cda6-4029-b4da-447ef61cb61a',
                    errors: [
                      {
                        code: 'contact_merged',
                        message:
                          "This contact has been merged. See the 'Link' header for the canonical contact.",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_merge_history: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          escape_identity: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/archive',
    describeRoute({
      summary: 'Archive contact',
      tags: ['Contacts'],
      operationId: 'ArchiveContact',
      description:
        'You can archive a single contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactArchivedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '8d6c0b2e-4f7a-4c9d-9e1b-3a2f4d5c6b7e',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/unarchive',
    describeRoute({
      summary: 'Unarchive contact',
      tags: ['Contacts'],
      operationId: 'UnarchiveContact',
      description:
        'You can unarchive a single contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactUnarchivedSchema)),
            },
          },
        },
        '400': {
          description: "Contact can't be restored",
          content: {
            'application/json': {
              examples: {
                'Blocked contact': {
                  value: {
                    type: 'error.list',
                    request_id: '9e7d1c3f-5a8b-4d0e-8f2c-4b3a5e6d7c8f',
                    errors: [
                      {
                        code: 'not_restorable',
                        message:
                          'User has been blocked and is not restorable. See your App blocked user list for more detail.',
                      },
                    ],
                  },
                },
                'Merged contact': {
                  value: {
                    type: 'error.list',
                    request_id: '0f8e2d4a-6b9c-4e1f-9a3d-5c4b6f7e8d9a',
                    errors: [
                      {
                        code: 'bad_request',
                        message: 'User has been merged and is not restorable.',
                      },
                    ],
                  },
                },
                'Pending permanent deletion': {
                  value: {
                    type: 'error.list',
                    request_id: '1a9f3e5b-7c0d-4f2a-8b4e-6d5c7a8f9e0b',
                    errors: [
                      {
                        code: 'bad_request',
                        message:
                          'User has been marked for permanent deletion and is not restorable.',
                      },
                    ],
                  },
                },
                'Duplicate contact': {
                  value: {
                    type: 'error.list',
                    request_id: '2b0a4f6c-8d1e-4a3b-9c5f-7e6d8b9a0f1c',
                    errors: [
                      {
                        code: 'unique_user_constraint',
                        message:
                          'This user is archived but cannot be restored because another user exists with this email or user_id.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '3c1b5a7d-9e2f-4b4c-8d6a-8f7e9c0b1a2d',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:id/banners',
    describeRoute({
      summary: 'List banners for a contact',
      tags: ['Banners', 'Contacts'],
      operationId: 'listContactBanners',
      description:
        'Returns the banners a contact currently matches, so you can display them on\nsurfaces outside the Messenger (native mobile apps, kiosks, embedded tools).\n\nEach banner in the response includes a `view_id`. Use it to record a dismissal\nwith the dismiss endpoint. A returned banner is treated as shown: requesting\nthis endpoint records an impression for each banner returned, so call it at the\npoint you are about to display the banners, not speculatively.\n\nRequires the `read_write_users` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'banner',
                        id: '486517',
                        view_id: '645719311',
                        title: 'Hi there',
                        body: '<p class="no-margin">Hi there!</p>',
                        style: 'inline',
                        position: 'top',
                        show_dismiss_button: true,
                        action: null,
                        client_targeting: null,
                        created_at: 1780580493,
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(BannerListSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '57055cde-3d0d-4c67-b5c9-b20b80340bf0',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:id/banners/:view_id/dismiss',
    describeRoute({
      summary: 'Dismiss a banner for a contact',
      tags: ['Banners', 'Contacts'],
      operationId: 'dismissContactBanner',
      description:
        'Records that a contact has dismissed a banner. Dismissals are shared across\nsurfaces, so a banner dismissed through this endpoint will also stop appearing\nin the web Messenger for that contact, and vice versa.\n\nThe request is idempotent: dismissing an already-dismissed banner succeeds and\nreturns the same response.\n\nRequires the `read_write_users` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: { type: 'banner_dismiss', view_id: '645719311', dismissed: true },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(BannerDismissSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': {
          description: 'Banner view or contact not found',
          content: {
            'application/json': {
              examples: {
                'Banner view not found': {
                  value: {
                    type: 'error.list',
                    request_id: '57055cde-3d0d-4c67-b5c9-b20b80340bf0',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '8a2d6f0e-4b7c-4e19-9f3a-1c5e8b2d7f46',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, view_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/block',
    describeRoute({
      summary: 'Block contact',
      tags: ['Contacts'],
      operationId: 'BlockContact',
      description:
        'Block a single contact.<br>**Note:** conversations of the contact will also be archived during the process.<br>More details in [FAQ How do I block Inbox spam?](https://www.intercom.com/help/en/articles/8838656-inbox-faqs)\n\nRequires the `read_write_users` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactBlockedSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '4d2c6b8e-0f3a-4c5d-9e7b-9a8f0d1c2b3e',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'The user 63a07ddf05a32042dffac965 could not be found',
                      },
                    ],
                  },
                },
                'Company email address': {
                  value: {
                    type: 'error.list',
                    request_id: '5e3d7c9f-1a4b-4d6e-8f8c-0b9a1e2d3c4f',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'The user 63a07ddf05a32042dffac965 has a company email address',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:id/merge_histories',
    describeRoute({
      summary: 'Get contact merge history',
      tags: ['Contacts'],
      operationId: 'ListContactMergeHistory',
      description:
        'Retrieve the paginated list of contacts that have been merged into a given contact.\n\nOnly available for contacts with a `user` role. Returns a `404` if the contact is not found or has a `lead` role.\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'merge_history',
                        source_contact_id: '5ba682d23d7cf92bef87bfd3',
                        source_contact_role: 'lead',
                        merged_at: 1571672154,
                      },
                    ],
                    next_cursor: 'eyJpZCI6IjYyMzQ1NiJ9',
                    has_more: true,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(MergeHistoryListSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '45b30bd1-75d2-40cc-bb39-74ac133a2836',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '69c5df7c-0c2b-5596-90f6-b3b636ea51c8',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Contact not found',
          content: {
            'application/json': {
              examples: {
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '45b30bd1-75d2-40cc-bb39-74ac133a2836',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
                'Contact is not a user': {
                  value: {
                    type: 'error.list',
                    errors: [{ code: 'not_found', message: 'Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Invalid parameter',
          content: {
            'application/json': {
              examples: {
                'Invalid per_page': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'parameter_invalid', message: 'Limit is too big' }],
                  },
                },
                'Invalid cursor': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'must be a valid base64-encoded JSON cursor',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(150),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/bulk',
    describeRoute({
      summary: 'Bulk update contacts',
      tags: ['Contacts'],
      operationId: 'BulkUpdateContacts',
      description:
        'You can bulk update contacts by submitting an array of contact objects with the fields to update. Each contact must include an `id` field identifying the contact to update. You can also add or remove tags on each contact by including a `tags` object.\n\nOnly the fields listed in the request schema below can be set. Any other fields in a contact object are ignored.\n\nThe endpoint creates an async job that processes the updates in the background. Use the returned job ID with `GET /contacts/bulk/{id}` to check the job status.\n\n{% admonition type="info" name="Limits" %}\n  - Maximum of 100 contacts per request.\n  - You can append tasks to an existing job by including `job.id` in the request body.\n  - Tag application is best-effort and processed asynchronously: unknown tag IDs are skipped, and per-tag results are not returned in the job status.\n{% /admonition %}\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      responses: {
        '202': {
          description: 'Accepted',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: 'job_v2_1',
                    type: 'contacts.bulk.job',
                    state: 'running',
                    created_at: 1713360000,
                    updated_at: 1713360060,
                    completed_at: null,
                    tasks: [
                      {
                        id: 'task_v2_1',
                        item_count: 3,
                        state: 'pending',
                        created_at: 1713360000,
                        started_at: null,
                        completed_at: null,
                      },
                    ],
                    url: 'https://api.intercom.io/contacts/bulk/job_v2_1',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactsBulkJobSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '1a6d2e20-cdad-5c98-a063-26454d9eb71d',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                job_closed: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [
                      { code: 'forbidden', message: 'job job_v2_1 is closed for new task updates' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                job_not_found: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [{ code: 'job_not_found', message: 'job job_v2_1 not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              examples: {
                missing_contacts: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [
                      { code: 'field_not_found', message: 'contacts field must be supplied' },
                    ],
                  },
                },
                missing_id: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [
                      { code: 'field_not_found', message: 'contacts must be identified by id' },
                    ],
                  },
                },
                too_many_contacts: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'maximum number of contacts per request is 100',
                      },
                    ],
                  },
                },
                contacts_not_an_array: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [{ code: 'type_mismatch', message: 'contacts must be an array' }],
                  },
                },
                contact_not_an_object: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [{ code: 'type_mismatch', message: 'each contact must be an object' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BulkUpdateContactsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/bulk',
    describeRoute({
      summary: 'Bulk create contacts',
      tags: ['Contacts'],
      operationId: 'BulkCreateContacts',
      description:
        'You can bulk create contacts by submitting an array of contact objects. This is a **strict create** and never updates an existing contact.\n\nThe endpoint creates an async job that processes the items in the background. Use the returned job ID with `GET /contacts/bulk/{id}` to check the job status.\n\nOnly the fields listed in the request schema below can be set. Any other fields in a contact object are ignored.\n\n{% admonition type="info" name="Handling existing contacts" %}\n  If a contact already exists with the given `external_id` or `email` (including an archived contact), that item is rejected and the job\'s `state` ends as `completed_with_errors`. New contacts in the same request are still created. The job `state` from `GET /contacts/bulk/{id}` is the signal that one or more items were rejected.\n\n  Created contacts aren\'t returned with IDs in the response. Look them up afterwards with [Get a contact by External ID](/docs/references/rest-api/api.intercom.io/contacts/showcontactbyexternalid) or [Search contacts](/docs/references/rest-api/api.intercom.io/contacts/searchcontacts).\n{% /admonition %}\n\n{% admonition type="info" name="Limits" %}\n  - Maximum of 100 contacts per request.\n  - You can append tasks to an existing job by including `job.id` in the request body.\n  - Tag application is best-effort and processed asynchronously: unknown tag IDs are skipped, and per-tag results are not returned in the job status.\n{% /admonition %}\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      responses: {
        '202': {
          description: 'Accepted',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: 'job_v2_2',
                    type: 'contacts.bulk.job',
                    state: 'running',
                    created_at: 1713360000,
                    updated_at: 1713360060,
                    completed_at: null,
                    tasks: [
                      {
                        id: 'task_v2_2',
                        item_count: 2,
                        state: 'pending',
                        created_at: 1713360000,
                        started_at: null,
                        completed_at: null,
                      },
                    ],
                    url: 'https://api.intercom.io/contacts/bulk/job_v2_2',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactsBulkJobSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '941c4b1b-d76e-5cd5-a1bb-6d69ad1905ed',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                job_closed: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [
                      { code: 'forbidden', message: 'job job_v2_1 is closed for new task updates' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                job_not_found: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [{ code: 'job_not_found', message: 'job job_v2_1 not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              examples: {
                missing_contacts: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [
                      { code: 'field_not_found', message: 'contacts field must be supplied' },
                    ],
                  },
                },
                too_many_contacts: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'maximum number of contacts per request is 100',
                      },
                    ],
                  },
                },
                contacts_not_an_array: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [{ code: 'type_mismatch', message: 'contacts must be an array' }],
                  },
                },
                contact_not_an_object: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [{ code: 'type_mismatch', message: 'each contact must be an object' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BulkCreateContactsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/bulk/delete',
    describeRoute({
      summary: 'Bulk delete contacts',
      tags: ['Contacts'],
      operationId: 'BulkDeleteContacts',
      description:
        'You can delete contacts in bulk by submitting an array of contact `id`s.\n\nThe endpoint creates an async job that processes the deletes in the background. Use the returned job ID with `GET /contacts/bulk/{id}` to check the job status.\n\n{% admonition type="warning" name="Permanent deletion" %}\n  A contact that doesn\'t exist, or can\'t be deleted, fails that item and the job\'s `state` ends as `completed_with_errors` (visible via `GET /contacts/bulk/{id}`) without failing the rest of the batch.\n{% /admonition %}\n\n{% admonition type="info" name="Limits" %}\n  - Maximum of 1,000 contacts per request.\n  - You can append tasks to an existing job by including `job.id` in the request body.\n{% /admonition %}\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      responses: {
        '202': {
          description: 'Accepted',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: 'job_v2_3',
                    type: 'contacts.bulk.job',
                    state: 'running',
                    created_at: 1713360000,
                    updated_at: 1713360060,
                    completed_at: null,
                    tasks: [
                      {
                        id: 'task_v2_3',
                        item_count: 2,
                        state: 'pending',
                        created_at: 1713360000,
                        started_at: null,
                        completed_at: null,
                      },
                    ],
                    url: 'https://api.intercom.io/contacts/bulk/job_v2_3',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactsBulkJobSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a4abbb6a-8868-585e-be5b-b068a3dd5fd0',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                job_closed: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [
                      { code: 'forbidden', message: 'job job_v2_1 is closed for new task updates' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                job_not_found: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [{ code: 'job_not_found', message: 'job job_v2_1 not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              examples: {
                missing_contacts: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [
                      { code: 'field_not_found', message: 'contacts field must be supplied' },
                    ],
                  },
                },
                missing_id: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [
                      { code: 'field_not_found', message: 'contacts must be identified by id' },
                    ],
                  },
                },
                too_many_contacts: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'maximum number of contacts per request is 1000',
                      },
                    ],
                  },
                },
                contacts_not_an_array: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [{ code: 'type_mismatch', message: 'contacts must be an array' }],
                  },
                },
                contact_not_an_object: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [{ code: 'type_mismatch', message: 'each contact must be an object' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BulkDeleteContactsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/bulk/:id',
    describeRoute({
      summary: 'Get a bulk update job',
      tags: ['Contacts'],
      operationId: 'ShowBulkUpdateContactsJob',
      description:
        'You can check the status of a bulk contact update job. The `state` field indicates the overall job progress: `running`, `completed`, or `completed_with_errors`.\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: 'job_v2_1',
                    type: 'contacts.bulk.job',
                    state: 'completed',
                    created_at: 1713360000,
                    updated_at: 1713360120,
                    completed_at: 1713360120,
                    tasks: [
                      {
                        id: 'task_v2_1',
                        item_count: 3,
                        state: 'completed',
                        created_at: 1713360000,
                        started_at: 1713360060,
                        completed_at: 1713360120,
                      },
                    ],
                    url: 'https://api.intercom.io/contacts/bulk/job_v2_1',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactsBulkJobSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'e4462db2-6098-589c-b6b4-3f6c6e8f2250',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Job not found',
          content: {
            'application/json': {
              examples: {
                'Job not found': {
                  value: {
                    type: 'error.list',
                    request_id: '7e0c4a8d-9d5f-4bd8-8be6-3f2a9b4d8c05',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
