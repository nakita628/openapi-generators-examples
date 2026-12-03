import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CompanySchema,
  CompanyAttachedContactsSchema,
  CompanyAttachedSegmentsSchema,
  CompanyListSchema,
  CompanySearchResponseSchema,
  CompanyScrollSchema,
  CompanyUserListSchema,
  CreateOrUpdateCompanyRequestSchema,
  UpdateCompanyRequestSchema,
  DeletedCompanyObjectSchema,
  ErrorSchema,
  IntercomVersionSchema,
  NoteSchema,
  NoteListSchema,
  CompanySearchRequestSchema,
} from '../components'

export const companiesHandler = new Hono()
  .get(
    '/companies',
    describeRoute({
      summary: 'Retrieve companies',
      tags: ['Companies'],
      operationId: 'retrieveCompany',
      description:
        'You can fetch a single company by passing in `company_id` or `name`.\n\n  `https://api.intercom.io/companies?name={name}`\n\n  `https://api.intercom.io/companies?company_id={company_id}`\n\nYou can fetch all companies and filter by `segment_id` or `tag_id` as a query parameter.\n\n  `https://api.intercom.io/companies?tag_id={tag_id}`\n\n  `https://api.intercom.io/companies?segment_id={segment_id}`\n\nThe list is paged by page number. There is a limit of 10,000 companies; beyond that the request returns a `400` error and you should use the scroll endpoint instead.\n',
      responses: {
        '200': {
          description: 'Successful',
          content: {
            'application/json': {
              examples: {
                'List of companies': {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'company',
                        company_id: 'remote_companies_scroll_2',
                        id: '6762f07a1bb69f9f2193baea',
                        app_id: 'this_is_an_id153_that_should_be_at_least_',
                        name: 'IntercomQATest1',
                        remote_created_at: 1734537338,
                        created_at: 1734537338,
                        updated_at: 1734537338,
                        monthly_spend: 0,
                        session_count: 0,
                        user_count: 4,
                        tags: { type: 'tag.list', tags: [] },
                        segments: { type: 'segment.list', segments: [] },
                        plan: {},
                        custom_attributes: {},
                        notes: {
                          type: 'note.list',
                          data: [],
                          url: '/companies/6762f07a1bb69f9f2193baea/notes',
                          total_count: 0,
                          has_more: false,
                        },
                      },
                    ],
                    pages: { type: 'pages', next: null, page: 1, per_page: 15, total_pages: 1 },
                    total_count: 1,
                  },
                },
                'Single company (company_id or name)': {
                  value: {
                    type: 'company',
                    company_id: '1',
                    id: '6762f07f1bb69f9f2193baf5',
                    app_id: 'this_is_an_id159_that_should_be_at_least_',
                    name: 'company1',
                    remote_created_at: 1734537343,
                    created_at: 1734537343,
                    updated_at: 1734537343,
                    monthly_spend: 0,
                    session_count: 0,
                    user_count: 1,
                    tags: { type: 'tag.list', tags: [] },
                    segments: { type: 'segment.list', segments: [] },
                    plan: {},
                    custom_attributes: {},
                    notes: {
                      type: 'note.list',
                      data: [
                        {
                          id: '17495962',
                          type: 'note',
                          url: '/notes/17495962',
                          body: '<p>Text for the note.</p>',
                        },
                      ],
                      url: '/companies/6762f07f1bb69f9f2193baf5/notes',
                      total_count: 1,
                      has_more: false,
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([CompanySchema, CompanyListSchema, CompanyUserListSchema]),
                ),
              ),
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
                    request_id: '4a0e1b25-bd6f-4e92-be70-5f612c839ea4',
                    errors: [{ code: 'parameter_invalid', message: 'Per Page is too big' }],
                  },
                },
                'Page limit reached': {
                  value: {
                    type: 'error.list',
                    request_id: '5b1f2c36-ce70-4fa3-cf81-6a723d94afb5',
                    errors: [
                      { code: 'bad_request', message: 'page limit reached, please use scroll API' },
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
                    request_id: '2fa563ba-f9c9-4281-a76b-10bfd777dfd7',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Company Not Found',
          content: {
            'application/json': {
              examples: {
                'Company Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '9bc4fc62-7cdf-4f72-a56e-02af4836d499',
                    errors: [{ code: 'company_not_found', message: 'Company Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '503': {
          description: 'Service Unavailable',
          content: {
            'application/json': {
              examples: {
                'Search temporarily unavailable': {
                  value: {
                    type: 'error.list',
                    request_id: '6c2a3d47-df81-40b4-d092-7b834ea5b0c6',
                    errors: [
                      { code: 'service_unavailable', message: 'Feature temporarily unavailable' },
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
          name: Schema.optionalKey(Schema.String),
          company_id: Schema.optionalKey(Schema.String),
          tag_id: Schema.optionalKey(Schema.String),
          segment_id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['user', 'users'])),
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
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(60)),
          ),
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
    '/companies',
    describeRoute({
      summary: 'Create or Update a company',
      tags: ['Companies'],
      operationId: 'createOrUpdateCompany',
      description:
        'You can create or update a company.\n\nCompanies will be only visible in Intercom when there is at least one associated user.\n\nCompanies are looked up via `company_id` in a `POST` request, if not found via `company_id`, the new company will be created, if found, that company will be updated.\n\nYou must send either `company_id` or `id`. A request with neither returns a `400` error.\n\nEvery custom attribute you send must already exist in your workspace. Sending one that doesn\'t returns a `400` error.\n\n{% admonition type="warning" name="Using `company_id`" %}\n  You can set a unique `company_id` value when creating a company. However, it is not possible to update `company_id`. Be sure to set a unique value once upon creation of the company.\n{% /admonition %}\n\nRequires the `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful',
          content: {
            'application/json': {
              examples: {
                Successful: {
                  value: {
                    type: 'company',
                    company_id: 'company_remote_id',
                    id: '6762f0761bb69f9f2193bae2',
                    app_id: 'this_is_an_id147_that_should_be_at_least_',
                    name: 'my company',
                    remote_created_at: 1374138000,
                    created_at: 1734537334,
                    updated_at: 1734537334,
                    monthly_spend: 0,
                    session_count: 0,
                    user_count: 0,
                    tags: { type: 'tag.list', tags: [] },
                    segments: { type: 'segment.list', segments: [] },
                    plan: {},
                    custom_attributes: { industry: 'manufacturing' },
                    notes: {
                      type: 'note.list',
                      data: [],
                      url: '/companies/6762f0761bb69f9f2193bae2/notes',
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
                    request_id: null,
                    errors: [{ code: 'bad_request', message: "bad 'test' parameter" }],
                  },
                },
                'Missing company_id': {
                  value: {
                    type: 'error.list',
                    request_id: '0c6a6de1-7f2b-4a5e-9a3c-1b2d8e4f5a60',
                    errors: [{ code: 'bad_request', message: "missing 'company_id' parameter" }],
                  },
                },
                'Custom attribute does not exist': {
                  value: {
                    type: 'error.list',
                    request_id: '1d7b7ef2-8a3c-4b6f-8b4d-2c3e9f506b71',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: "Custom attribute 'plan_tier' does not exist",
                      },
                    ],
                  },
                },
                'Custom attribute value is an object': {
                  value: {
                    type: 'error.list',
                    request_id: '2e8c8f03-9b4d-4c70-9c5e-3d4f0a617c82',
                    errors: [
                      {
                        code: 'nested_custom_attributes',
                        message: 'Cannot submit an object as a custom attribute value',
                      },
                    ],
                  },
                },
                'Company is not an object': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 422, message: 'invalid company data structure' }],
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
                    request_id: '8a9f415f-e9df-41e9-ba1f-739914f66551',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '3f9d9014-ac5e-4d81-ad6f-4e501b728d93',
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
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              examples: {
                'Monthly spend out of range': {
                  value: {
                    type: 'error.list',
                    request_id: '3dfc2c5e-fe80-460e-9b42-765c2835beeb',
                    errors: [
                      {
                        code: 'unprocessable_entity',
                        message: 'monthly_spend has to be in range [-2147483648, 2147483647]',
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
    validator('json', Schema.toStandardSchemaV1(CreateOrUpdateCompanyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:company_id',
    describeRoute({
      summary: 'Retrieve a company by ID',
      tags: ['Companies'],
      operationId: 'RetrieveACompanyById',
      description: 'You can fetch a single company.',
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
                    id: '6762f07f1bb69f9f2193baf5',
                    app_id: 'this_is_an_id159_that_should_be_at_least_',
                    name: 'company1',
                    remote_created_at: 1734537343,
                    created_at: 1734537343,
                    updated_at: 1734537343,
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
                      url: '/companies/6762f07f1bb69f9f2193baf5/notes',
                      total_count: 0,
                      has_more: false,
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([CompanySchema, CompanyUserListSchema])),
              ),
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
                    request_id: 'ebc33a9a-9163-41a5-8ac3-fde3d8098bf7',
                    errors: [{ code: 'parameter_invalid', message: 'Per Page is too big' }],
                  },
                },
                'Page limit reached': {
                  value: {
                    type: 'error.list',
                    request_id: 'b739b9c2-ed4a-46f2-9fe9-3e2e7ba028fa',
                    errors: [
                      { code: 'bad_request', message: 'page limit reached, please use scroll API' },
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
                    request_id: 'caf73ce4-bda6-4f2b-bbfb-0d984d430335',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Company Not Found',
          content: {
            'application/json': {
              examples: {
                'Company Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '57d57564-b5e2-4064-abfe-4653e5ac24c0',
                    errors: [{ code: 'company_not_found', message: 'Company Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ company_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['user', 'users'])),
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
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(60)),
          ),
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
    '/companies/:company_id',
    describeRoute({
      summary: 'Update a company',
      tags: ['Companies'],
      operationId: 'UpdateCompany',
      description:
        'You can update a single company using the Intercom provisioned `id`.\n\nEvery custom attribute you send must already exist in your workspace. Sending one that doesn\'t returns a `400` error.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\n{% admonition type="warning" name="Using `company_id`" %}\n  When updating a company it is not possible to update `company_id`. This can only be set once upon creation of the company.\n{% /admonition %}\n\nRequires the `write_users_companies` OAuth scope.\n',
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
                    id: '6762f0841bb69f9f2193baff',
                    app_id: 'this_is_an_id165_that_should_be_at_least_',
                    name: 'company2',
                    remote_created_at: 1734537348,
                    created_at: 1734537348,
                    updated_at: 1734537348,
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
                      url: '/companies/6762f0841bb69f9f2193baff/notes',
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
                'Custom attribute does not exist': {
                  value: {
                    type: 'error.list',
                    request_id: '7d3b4e58-e092-41c5-e1a3-8c945fb6c1d7',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: "Custom attribute 'plan_tier' does not exist",
                      },
                    ],
                  },
                },
                'Custom attribute value is an object': {
                  value: {
                    type: 'error.list',
                    request_id: '8e4c5f69-f1a3-42d6-f2b4-9da56ac7d2e8',
                    errors: [
                      {
                        code: 'nested_custom_attributes',
                        message: 'Cannot submit an object as a custom attribute value',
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
                    request_id: '4748eb32-3261-4798-ace0-a5825edf4eb5',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '9f5d6a7a-02b4-43e7-a3c5-aeb67bd8e3f9',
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
          description: 'Company Not Found',
          content: {
            'application/json': {
              examples: {
                'Company Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: 'daa64b43-3e3c-4fc4-aef9-91eb40c7885c',
                    errors: [{ code: 'company_not_found', message: 'Company Not Found' }],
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
                'Monthly spend out of range': {
                  value: {
                    type: 'error.list',
                    request_id: 'b93c392a-918e-4fdf-bf6a-73554a31106c',
                    errors: [
                      {
                        code: 'unprocessable_entity',
                        message: 'monthly_spend has to be in range [-2147483648, 2147483647]',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ company_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateCompanyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:company_id',
    describeRoute({
      summary: 'Delete a company',
      tags: ['Companies'],
      operationId: 'deleteCompany',
      description:
        'Delete a single company.\n\nThe company record is kept in your workspace, but all contacts are detached. The contacts themselves are not deleted. Detaching contacts is permanent and can\'t be reversed. These changes may take some time to be reflected in your workspace.\n\nThe response returns `"deleted": true` as soon as the request is accepted; the contacts are detached in the background. A `company.deleted` webhook is sent after that work finishes, so it arrives some time after the response. No webhook is sent for a company that has no contacts attached, because there is nothing to detach.\n\n{% admonition type="warning" %}\nThird-party integrations that sync companies into Intercom (for example, Salesforce or Chargebee) will recreate any company deleted through this endpoint on their next sync. To prevent recreation, remove or filter the company at the source integration before deleting it via the API.\n{% /admonition %}\n\nRequires the `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful',
          content: {
            'application/json': {
              examples: {
                Successful: {
                  value: { id: '6762f0881bb69f9f2193bb09', object: 'company', deleted: true },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DeletedCompanyObjectSchema)),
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
                    request_id: '7b13fd9c-31be-40de-94e1-d71f260a3458',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a06e7b8b-13c5-44f8-b4d6-bfc78ce9f40a',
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
          description: 'Company Not Found',
          content: {
            'application/json': {
              examples: {
                'Company Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '4f41d1d6-7a42-45e3-a24e-544deb62da47',
                    errors: [{ code: 'company_not_found', message: 'Company Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ company_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:company_id/contacts',
    describeRoute({
      summary: 'List attached contacts',
      tags: ['Companies', 'Contacts'],
      operationId: 'ListAttachedContacts',
      description:
        'You can fetch a list of all contacts that belong to a company.\n\nRequires the `read_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful',
          content: {
            'application/json': {
              examples: {
                Successful: {
                  value: {
                    type: 'list',
                    data: [],
                    total_count: 0,
                    pages: { type: 'pages', page: 1, per_page: 50, total_pages: 0 },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CompanyAttachedContactsSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Invalid starting_after': {
                  value: {
                    type: 'error.list',
                    request_id: 'b17f8a9b-139c-4418-b4e6-bfd79cf9040a',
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
                    request_id: 'f7586690-c217-47db-9042-cb9550b81260',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'c281819c-24d6-4509-c5e7-c0d89adfa51b',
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
          description: 'Company Not Found',
          content: {
            'application/json': {
              examples: {
                'Company Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '5dde0b79-8c81-4d9e-a4d4-736a44cf2f00',
                    errors: [{ code: 'company_not_found', message: 'Company Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ company_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          starting_after: Schema.optionalKey(Schema.String),
          include_merge_history: Schema.optionalKey(Schema.String),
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
    '/companies/:company_id/segments',
    describeRoute({
      summary: 'List attached segments for companies',
      tags: ['Companies'],
      operationId: 'ListAttachedSegmentsForCompanies',
      description:
        'You can fetch a list of all segments that belong to a company.\n\nRequires the `read_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful',
          content: {
            'application/json': {
              examples: { Successful: { value: { type: 'list', data: [] } } },
              schema: resolver(Schema.toStandardSchemaV1(CompanyAttachedSegmentsSchema)),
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
                    request_id: '91f04dce-5759-4d80-981e-f598ec989d1a',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'd392920d-35e7-461a-d6f8-d1e90be0b62c',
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
          description: 'Company Not Found',
          content: {
            'application/json': {
              examples: {
                'Company Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: 'de5d939e-77fb-46d7-a3b9-f34199d9f25a',
                    errors: [{ code: 'company_not_found', message: 'Company Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ company_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:company_id/notes',
    describeRoute({
      summary: 'List all company notes',
      tags: ['Notes', 'Companies'],
      operationId: 'listCompanyNotes',
      description:
        'You can fetch a list of notes that are associated to a company.\n\nRequires the `read_users_companies` OAuth scope.\n',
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
                        company: { type: 'company', id: '5f4d3c1c-7b1b-4d7d-a97e-6095715c6632' },
                        author: {
                          type: 'admin',
                          id: '991267581',
                          name: 'Ciaran122 Lee',
                          email: 'admin122@email.com',
                          away_mode_enabled: false,
                          away_mode_reassign: false,
                          away_status_reason_id: null,
                          has_inbox_seat: true,
                          team_ids: [],
                          team_priority_level: {},
                        },
                        body: '<p>This is a note.</p>',
                      },
                    ],
                    total_count: 1,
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
                    request_id: '4a1f7c90-2b63-4f18-9d7a-0c5e8b41d9f2',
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
                    request_id: '7d2e5b14-8a06-4c39-bf5d-91e07c3a6b48',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '0f6c3a92-57d1-4e80-b23f-6a9d5c8e14b7',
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
          description: 'Company not found',
          content: {
            'application/json': {
              examples: {
                'Company not found': {
                  value: {
                    type: 'error.list',
                    request_id: '57055cde-3d0d-4c67-b5c9-b20b80340bf0',
                    errors: [{ code: 'company_not_found', message: 'Company Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ company_id: Schema.String }))),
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
    '/companies/:company_id/notes',
    describeRoute({
      summary: 'Create a company note',
      tags: ['Notes', 'Companies'],
      operationId: 'createCompanyNote',
      description:
        'You can add a note to a single company.\n\nRequires the `write_users_companies` OAuth scope.\n',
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
                    company: { type: 'company', id: '5f4d3c1c-7b1b-4d7d-a97e-6095715c6632' },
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
                    request_id: '2b84c6e0-91fd-4a37-8c52-6e7d093af415',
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
                    request_id: '5e9a2d71-6c04-4bf8-93ae-1d0f74b25c69',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '8c1b70d3-4f25-49ea-a6d8-3b5f92e07a14',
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
          description: 'Company or admin not found',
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
                'Company not found': {
                  value: {
                    type: 'error.list',
                    request_id: '6f372239-0259-428f-9943-91b8f7a92162',
                    errors: [{ code: 'company_not_found', message: 'Company Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ company_id: Schema.String }))),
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
              description:
                'The unique identifier of the admin creating the note. If not provided, defaults to the admin associated with the access token.',
              jsonSchemaExamples: ['991267583'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/search',
    describeRoute({
      summary: 'Search companies',
      tags: ['Companies'],
      operationId: 'searchCompanies',
      description:
        "You can search for companies by the value of their attributes in order to fetch exactly the companies you want.\n\nTo search for companies, send a `POST` request to `https://api.intercom.io/companies/search`, with a query object in the body defining your filters.\n\nNote that the API does not include companies who have no associated users in search results.\n\n{% admonition type=\"warning\" name=\"Optimizing search queries\" %}\n  Search queries can be complex, so optimizing them can help the performance of your search.\n  Use the `AND` and `OR` operators to combine multiple filters to get the exact results you need and utilize\n  pagination to limit the number of results returned. The default is `15` results per page.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#example-search-conversations-request) for more details on how to use the `starting_after` param.\n{% /admonition %}\n\n### Nesting & Limitations\n\nYou can nest these filters in order to get even more granular insights that pinpoint exactly what you need. Example: (1 OR 2) AND (3 OR 4).\nThere are some limitations to the amount of multiple's there can be:\n* There's a limit of max 2 nested filters\n* There's a limit of max 15 filters for each AND or OR group\n\n### Accepted Fields\n\nMost keys listed as part of the Companies Model are searchable. The value you search for has to match the accepted type, otherwise the query will fail (ie. as `created_at` accepts a date, the `value` cannot be a string such as `\"foobar\"`).\n\n| Field                              | Type                           |\n| ---------------------------------- | ------------------------------ |\n| company_id                         | String                         |\n| name                               | String                         |\n| created_at                         | Date (UNIX Timestamp)          |\n| updated_at                         | Date (UNIX Timestamp)          |\n| remote_created_at                  | Date (UNIX Timestamp)          |\n| last_request_at                    | Date (UNIX Timestamp)          |\n| monthly_spend                      | Integer                        |\n| session_count                      | Integer                        |\n| user_count                         | Integer                        |\n| tag_id                             | String                         |\n| custom_attributes.{attribute_name} | String                         |\n\nThe `plan.id` and `plan.name` fields are not searchable and return a `400` error with code `invalid_field`.\n\n### Accepted Operators\n\nThe table below shows the operators you can use to define how you want to search for the value. The operator should be put in as a string (`\"=\"`). The operator has to be compatible with the field's type (eg. you cannot search with `>` for a given string value as it's only compatible for integer's and dates). Searching by `tag_id` supports only the `=` and `!=` operators. The `IN` and `NIN` operators are not supported for Date fields.\n\n| Operator | Valid Types                      | Description                                                      |\n| :------- | :------------------------------- | :--------------------------------------------------------------- |\n| =        | All                              | Equals                                                           |\n| !=       | All                              | Doesn't Equal                                                    |\n| IN       | All except Date and tag_id       | In<br>Shortcut for `OR` queries<br>Values must be in Array       |\n| NIN      | All except Date and tag_id       | Not In<br>Shortcut for `OR !` queries<br>Values must be in Array |\n| >        | Integer<br>Date (UNIX Timestamp) | Greater than                                                     |\n| <       | Integer<br>Date (UNIX Timestamp) | Lower than                                                       |\n| ~        | String                           | Contains                                                         |\n| !~       | String                           | Doesn't Contain                                                  |\n| ^        | String                           | Starts With                                                      |\n| $        | String                           | Ends With                                                        |\n\n### Sorting\n\nPass an optional `sort` object with a `field` and an `order` (`ascending` or `descending`; defaults to `descending`) to order the results. An invalid `order` returns a `400` error with code `invalid_sort_order`. `tag_id` can be used as a filter but not as a sort field.\n\n### Pagination\n\nPass an optional `pagination` object with `per_page` and `starting_after`. `per_page` defaults to 15 and must be between 1 and 150; anything else returns a `400` error with code `invalid_per_page`. Take `starting_after` from `pages.next` in the previous response, and send it with the same `sort` you used for that response. A cursor from a sort on a text field such as `name`, sent with a sort on a number or date field (or the other way round), returns a `400` error with code `client_error`. Leaving out `sort` sorts by `last_request_at`, a date. A cursor sent with a different sort of the same kind is accepted, but the page it returns doesn't follow on from the previous one.\n\nRequires the `read_users_companies` OAuth scope.\n",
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
              schema: resolver(Schema.toStandardSchemaV1(CompanySearchResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Unsupported field': {
                  value: {
                    type: 'error.list',
                    request_id: '8d6c1f0a-3b2e-4a17-9c5d-1f0e2a3b4c5d',
                    errors: [
                      { code: 'invalid_field', message: 'segment_id is not a valid search field' },
                    ],
                  },
                },
                'Invalid sort order': {
                  value: {
                    type: 'error.list',
                    request_id: 'f5b4b42f-5709-433c-f81a-f30b2da2d84e',
                    errors: [
                      {
                        code: 'invalid_sort_order',
                        message:
                          "Invalid sort order 'sideways'. Must be one of: ascending, descending",
                      },
                    ],
                  },
                },
                'Sort is not an object': {
                  value: {
                    type: 'error.list',
                    request_id: '06c5c530-681a-444d-092b-041c3eb3e95f',
                    errors: [
                      {
                        code: 'client_error',
                        message:
                          "Invalid sort parameter. Expected an object with 'field' and 'order'.",
                      },
                    ],
                  },
                },
                'Pagination is not an object': {
                  value: {
                    type: 'error.list',
                    request_id: '17d6d641-792b-455e-1a3c-152d4fc4fa60',
                    errors: [
                      {
                        code: 'client_error',
                        message: 'Invalid pagination parameter. Expected an object.',
                      },
                    ],
                  },
                },
                'Per page out of range': {
                  value: {
                    type: 'error.list',
                    request_id: '4a09095a-ac5e-4882-4d6f-485072f72d93',
                    errors: [
                      {
                        code: 'invalid_per_page',
                        message: 'per_page must be an integer between 0 and 150',
                      },
                    ],
                  },
                },
                'Cursor does not match the sort': {
                  value: {
                    type: 'error.list',
                    request_id: '28e7e752-8a3c-4660-2b4d-263e50d50b71',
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
                    request_id: 'f0dc95f1-9e46-4e8d-8150-89365c2c5195',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'e4a3a31e-46f8-422b-e709-e2fa1cf1c73d',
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
        '503': {
          description: 'Service Unavailable',
          content: {
            'application/json': {
              examples: {
                'Search temporarily unavailable': {
                  value: {
                    type: 'error.list',
                    request_id: '39f8f863-9b4d-4771-3c5e-374f61e61c82',
                    errors: [
                      { code: 'service_unavailable', message: 'Feature temporarily unavailable' },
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
    validator('json', Schema.toStandardSchemaV1(CompanySearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/list',
    describeRoute({
      summary: 'List all companies',
      tags: ['Companies'],
      operationId: 'listAllCompanies',
      description:
        'You can list companies. The company list is sorted by the `last_request_at` field and by default is ordered descending, most recently requested first.\n\nNote that the API does not include companies who have no associated users in list responses.\n\nWhen using the Companies endpoint and the pages object to iterate through the returned companies, there is a limit of 10,000 Companies that can be returned. If you need to list or iterate on more than 10,000 Companies, please use the [Scroll API](https://developers.intercom.com/reference#iterating-over-all-companies). Going past that limit returns a `400` error with code `bad_request`.\n{% admonition type="warning" name="Pagination" %}\n  This endpoint pages by page number, not by cursor. Use the `page` and `per_page` query parameters, and the `page`, `total_pages` and `next` values in the `pages` object of the response. The default is `15` results per page.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#pagination-for-list-apis) for more details.\n{% /admonition %}\n\nRequires the `read_users_companies` or `write_users_companies` OAuth scope.\n',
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
                        type: 'company',
                        company_id: 'remote_companies_scroll_2',
                        id: '6762f0941bb69f9f2193bb25',
                        app_id: 'this_is_an_id189_that_should_be_at_least_',
                        name: 'IntercomQATest1',
                        remote_created_at: 1734537364,
                        created_at: 1734537364,
                        updated_at: 1734537364,
                        monthly_spend: 0,
                        session_count: 0,
                        user_count: 4,
                        tags: { type: 'tag.list', tags: [] },
                        segments: { type: 'segment.list', segments: [] },
                        plan: {},
                        custom_attributes: {},
                        notes: {
                          type: 'note.list',
                          data: [],
                          url: '/companies/6762f0941bb69f9f2193bb25/notes',
                          total_count: 0,
                          has_more: false,
                        },
                      },
                    ],
                    pages: { type: 'pages', next: null, page: 1, per_page: 15, total_pages: 1 },
                    total_count: 1,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CompanyListSchema)),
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
                    request_id: '5b1a1a6b-bd6f-4993-5e70-5961830833a4',
                    errors: [{ code: 'parameter_invalid', message: 'Per Page is too big' }],
                  },
                },
                'Page limit reached': {
                  value: {
                    type: 'error.list',
                    request_id: '7d3c3c8d-df81-4bb5-7092-7b83a52a55c6',
                    errors: [
                      { code: 'bad_request', message: 'page limit reached, please use scroll API' },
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
                    request_id: '537ccc45-2cae-4e72-ac2f-849f1422a771',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '8e4d4d9e-e092-4cc6-81a3-8c94b63b66d7',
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
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(60)),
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
  .get(
    '/companies/scroll',
    describeRoute({
      summary: 'Scroll over all companies',
      tags: ['Companies'],
      operationId: 'scrollOverAllCompanies',
      description:
        '      The `list all companies` functionality does not work well for huge datasets, and can result in errors and performance problems when paging deeply. The Scroll API provides an efficient mechanism for iterating over all companies in a dataset.\n\n- Each app can only have 1 scroll open at a time. Starting a second one returns a `400` error with code `scroll_exists`.\n- If the scroll isn\'t used for 1 minute, it expires and calls with that scroll param return a `404` error with code `not_found`.\n- If the end of the scroll is reached, `data` will be empty and the scroll parameter will expire.\n\nThe response always has `pages` and `total_count` set to `null`. Use `scroll_param` to fetch the next page.\n\n{% admonition type="info" name="Scroll Parameter" %}\n  You can get the first page of companies by simply sending a GET request to the scroll endpoint.\n  For subsequent requests you will need to use the scroll parameter from the response.\n{% /admonition %}\n{% admonition type="danger" name="Scroll network timeouts" %}\n  Since scroll is often used on large datasets network errors such as timeouts can be encountered. When this occurs you will see a HTTP 500 error with the following message:\n  "Request failed due to an internal network error. Please restart the scroll operation."\n  If this happens, you will need to restart your scroll query: It is not possible to continue from a specific point when using scroll.\n{% /admonition %}\n\nRequires the `read_users_companies` OAuth scope.\n',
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
                        type: 'company',
                        company_id: 'remote_companies_scroll_2',
                        id: '6762f0971bb69f9f2193bb2b',
                        app_id: 'this_is_an_id193_that_should_be_at_least_',
                        name: 'IntercomQATest1',
                        remote_created_at: 1734537367,
                        created_at: 1734537367,
                        updated_at: 1734537367,
                        monthly_spend: 0,
                        session_count: 0,
                        user_count: 4,
                        tags: { type: 'tag.list', tags: [] },
                        segments: { type: 'segment.list', segments: [] },
                        plan: {},
                        custom_attributes: {},
                        notes: {
                          type: 'note.list',
                          data: [],
                          url: '/companies/6762f0971bb69f9f2193bb2b/notes',
                          total_count: 0,
                          has_more: false,
                        },
                      },
                    ],
                    pages: null,
                    total_count: null,
                    scroll_param: '69352cd2-ab5b-42ac-b004-a13d4e55e9b0',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CompanyScrollSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Scroll already open': {
                  value: {
                    type: 'error.list',
                    request_id: '9f5e5eaf-f1a3-4dd7-92b4-9da5c74c77e8',
                    errors: [
                      {
                        code: 'scroll_exists',
                        message: 'scroll already exists for this workspace',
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
                    request_id: 'ca269b05-8c42-4615-a28d-7df0eb1687c5',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'b17a7ac1-13c5-4ff9-b4d6-bfc7e96e99fa',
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
          description: 'Scroll Parameter Not Found',
          content: {
            'application/json': {
              examples: {
                'Scroll parameter not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'a06f6fb0-02b4-4ee8-a3c5-aeb6d85d88f9',
                    errors: [{ code: 'not_found', message: 'scroll parameter not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '503': {
          description: 'Service Unavailable',
          content: {
            'application/json': {
              examples: {
                'Scroll temporarily unavailable': {
                  value: {
                    type: 'error.list',
                    request_id: 'c28b8bd2-24d6-40aa-c5e7-c0d8fa7faa0b',
                    errors: [
                      { code: 'service_unavailable', message: 'Feature temporarily unavailable' },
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
      Schema.toStandardSchemaV1(Schema.Struct({ scroll_param: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
