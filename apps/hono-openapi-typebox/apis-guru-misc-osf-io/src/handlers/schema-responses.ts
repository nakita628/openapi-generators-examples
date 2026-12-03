import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const schemaResponsesHandler = new Hono()
  .get(
    '/schema_responses/',
    describeRoute({
      description:
        'This retrieves a paginated list of all active Schema Responses that are public.\n#### Returns\nReturns a JSON object containing `data` and `links` keys. The `data` key contains an array of 10 Schema Responses. Each resource in the array is a separate Registration Schemas object. The `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
      operationId: 'schema_responses_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      attributes: Type.Object(
                        {
                          date_created: Type.Optional(
                            Type.Integer({
                              description: 'The date the Schema Response was created',
                              readOnly: false,
                            }),
                          ),
                          date_modified: Type.Optional(
                            Type.Integer({
                              description:
                                'The date the Schema Response was most recently changed.',
                              readOnly: false,
                            }),
                          ),
                          date_submitted: Type.Optional(
                            Type.Integer({
                              description:
                                'The date the Schema Response was submitted for approval.',
                              readOnly: false,
                            }),
                          ),
                          is_original_response: Type.Optional(
                            Type.Boolean({
                              description:
                                'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                              readOnly: false,
                            }),
                          ),
                          is_pending_current_user_approval: Type.Optional(
                            Type.Boolean({
                              description:
                                'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                              readOnly: false,
                            }),
                          ),
                          reviews_state: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('initial'),
                                Type.Literal('in_progress'),
                                Type.Literal('approved'),
                                Type.Literal('pending_moderation'),
                              ],
                              {
                                description:
                                  'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                                readOnly: false,
                              },
                            ),
                          ),
                          revision_justification: Type.Optional(
                            Type.String({
                              description:
                                'A user provided string representing the reason a new Schema Response was needed.',
                              readOnly: false,
                            }),
                          ),
                          revision_responses: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                              },
                            ),
                          ),
                          updated_response_keys: Type.Optional(
                            Type.Array(Type.Any(), {
                              description:
                                'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                              readOnly: true,
                            }),
                          ),
                        },
                        { description: 'The properties of the Schema Response.', readOnly: false },
                      ),
                      id: Type.Optional(
                        Type.String({
                          description: 'The unique identifier of the Schema Response.',
                          readOnly: true,
                        }),
                      ),
                      links: Type.Optional(
                        Type.Object(
                          {
                            self: Type.Optional(
                              Type.String({
                                description: 'A link to the detail page for a Schema Response.',
                                readOnly: false,
                              }),
                            ),
                          },
                          {
                            description:
                              'URLs to alternative representations of the Schema Response entity.',
                            readOnly: false,
                          },
                        ),
                      ),
                      relationships: Type.Optional(
                        Type.Object(
                          {
                            actions: Type.Optional(
                              Type.String({
                                description:
                                  'A link to the Registration Schema Actions endpoint for this Schema Response.',
                                readOnly: false,
                              }),
                            ),
                            initiated_by: Type.Optional(
                              Type.String({
                                description:
                                  'A link to the User who initiated the creation of the Schema Response.',
                                readOnly: false,
                              }),
                            ),
                            registration: Type.Optional(
                              Type.String({
                                description: 'A link to the Registration for this Schema Response.',
                                readOnly: false,
                              }),
                            ),
                            registration_schema: Type.Optional(
                              Type.String({
                                description:
                                  'A link to the Registration Schema for this Schema Response.',
                                readOnly: false,
                              }),
                            ),
                          },
                          {
                            description:
                              'Links to other entities or entity collections that have a relationship to the file entity.',
                            readOnly: false,
                          },
                        ),
                      ),
                      type: Type.String({
                        description:
                          'The type identifier of the Schema Response (`schema-response`).',
                        readOnly: false,
                      }),
                    },
                    {
                      examples: [
                        {
                          data: {
                            attributes: {
                              revision_justification: 'I made a mistake.',
                              revision_responses: { Q1: 'updated response' },
                            },
                            type: 'schema-responses',
                          },
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        attributes: {
                          date_created: '2021-12-13T19:31:42.058Z',
                          date_modified: '2021-12-13T19:53:05.015Z',
                          date_submitted: '2021-12-13T19:53:02.837Z',
                          is_original_response: false,
                          is_pending_current_user_approval: false,
                          reviews_state: 'approved',
                          revision_justification: 'I made a mistake',
                          revision_responses: { q1: 'Answer 1', q2: 'Answer 2' },
                        },
                        id: '61b79f9eadbb5701424a2d5e',
                        relationships: {
                          actions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/schema_responses/61b79f9eadbb5701424a2d5e/actions/',
                                meta: {},
                              },
                            },
                          },
                          initiated_by: {
                            links: {
                              data: { id: 'swrv7', type: 'users' },
                              related: { href: 'https://api.osf.io/v2/users/swrv7/', meta: {} },
                            },
                          },
                          registration: {
                            links: {
                              data: { id: 'jxtek', type: 'registration' },
                              related: {
                                href: 'https://api.osf.io/v2/registrations/jxtek/',
                                meta: {},
                              },
                            },
                          },
                          registration_schema: {
                            links: {
                              data: {
                                id: '5e795fc0d2833800195735d0',
                                type: 'registration-schemas',
                              },
                              related: {
                                href: 'https://api.osf.io/v2/schemas/registrations/5e795fc0d2833800195735d0/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'registration-schemas',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      next: null,
                      prev: null,
                      self: 'https://api.test.osf.io/v2/schema_responses/',
                    },
                    meta: { per_page: 10, total: 1, version: '2.20' },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all Schema Responses',
      tags: ['Schema Responses'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema_responses/',
    describeRoute({
      description:
        'This endpoint creates a new Schema Response with an `in_progress` state. A new response can only be created if the current schema response is in an `approved` state.\n#### Returns\nReturns a JSON object with a `data` key containing an updated representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'schema_response_ppost',
      responses: {
        '201': {
          content: {
            '*/*': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      attributes: Type.Object(
                        {
                          date_created: Type.Optional(
                            Type.Integer({
                              description: 'The date the Schema Response was created',
                              readOnly: false,
                            }),
                          ),
                          date_modified: Type.Optional(
                            Type.Integer({
                              description:
                                'The date the Schema Response was most recently changed.',
                              readOnly: false,
                            }),
                          ),
                          date_submitted: Type.Optional(
                            Type.Integer({
                              description:
                                'The date the Schema Response was submitted for approval.',
                              readOnly: false,
                            }),
                          ),
                          is_original_response: Type.Optional(
                            Type.Boolean({
                              description:
                                'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                              readOnly: false,
                            }),
                          ),
                          is_pending_current_user_approval: Type.Optional(
                            Type.Boolean({
                              description:
                                'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                              readOnly: false,
                            }),
                          ),
                          reviews_state: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('initial'),
                                Type.Literal('in_progress'),
                                Type.Literal('approved'),
                                Type.Literal('pending_moderation'),
                              ],
                              {
                                description:
                                  'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                                readOnly: false,
                              },
                            ),
                          ),
                          revision_justification: Type.Optional(
                            Type.String({
                              description:
                                'A user provided string representing the reason a new Schema Response was needed.',
                              readOnly: false,
                            }),
                          ),
                          revision_responses: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                              },
                            ),
                          ),
                          updated_response_keys: Type.Optional(
                            Type.Array(Type.Any(), {
                              description:
                                'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                              readOnly: true,
                            }),
                          ),
                        },
                        { description: 'The properties of the Schema Response.', readOnly: false },
                      ),
                      id: Type.Optional(
                        Type.String({
                          description: 'The unique identifier of the Schema Response.',
                          readOnly: true,
                        }),
                      ),
                      links: Type.Optional(
                        Type.Object(
                          {
                            self: Type.Optional(
                              Type.String({
                                description: 'A link to the detail page for a Schema Response.',
                                readOnly: false,
                              }),
                            ),
                          },
                          {
                            description:
                              'URLs to alternative representations of the Schema Response entity.',
                            readOnly: false,
                          },
                        ),
                      ),
                      relationships: Type.Optional(
                        Type.Object(
                          {
                            actions: Type.Optional(
                              Type.String({
                                description:
                                  'A link to the Registration Schema Actions endpoint for this Schema Response.',
                                readOnly: false,
                              }),
                            ),
                            initiated_by: Type.Optional(
                              Type.String({
                                description:
                                  'A link to the User who initiated the creation of the Schema Response.',
                                readOnly: false,
                              }),
                            ),
                            registration: Type.Optional(
                              Type.String({
                                description: 'A link to the Registration for this Schema Response.',
                                readOnly: false,
                              }),
                            ),
                            registration_schema: Type.Optional(
                              Type.String({
                                description:
                                  'A link to the Registration Schema for this Schema Response.',
                                readOnly: false,
                              }),
                            ),
                          },
                          {
                            description:
                              'Links to other entities or entity collections that have a relationship to the file entity.',
                            readOnly: false,
                          },
                        ),
                      ),
                      type: Type.String({
                        description:
                          'The type identifier of the Schema Response (`schema-response`).',
                        readOnly: false,
                      }),
                    },
                    {
                      examples: [
                        {
                          data: {
                            attributes: {
                              revision_justification: 'I made a mistake.',
                              revision_responses: { Q1: 'updated response' },
                            },
                            type: 'schema-responses',
                          },
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        date_created: '2021-12-21T14:10:32.665084',
                        date_modified: '2021-12-21T14:10:32.665111',
                        date_submitted: null,
                        reviews_state: 'in_progress',
                        revision_justification: '',
                        revision_responses: {
                          summary: 'A summary of what is contained in this registration.',
                          uploader: [],
                        },
                        updated_response_keys: [],
                      },
                      id: '61c1e058e88376000a90e5dd',
                      links: {
                        self: 'https://api.osf.io/v2/schema_responses/61c1e058e88376000a90e5dd/',
                      },
                      relationships: {
                        actions: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/schema_responses/61c1e058e88376000a90e5dd/actions/',
                              meta: {},
                            },
                          },
                        },
                        initiated_by: {
                          data: { id: 'zpw9n', type: 'users' },
                          links: {
                            related: { href: 'https://api.osf.io/v2/users/zpw9n/', meta: {} },
                          },
                        },
                        registration: {
                          data: { id: 'e4ygz', type: 'registrations' },
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/registrations/e4ygz/',
                              meta: {},
                            },
                          },
                        },
                        registration_schema: {
                          data: { id: '5e13965879bee100010a790f', type: 'registration-schemas' },
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/schemas/registrations/5e13965879bee100010a790f/',
                              meta: {},
                            },
                          },
                        },
                      },
                      type: 'schema-responses',
                    },
                    meta: { version: '2.0' },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a new Schema Response',
      tags: ['Schema Responses'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            attributes: Type.Object(
              {
                date_created: Type.Optional(
                  Type.Integer({
                    description: 'The date the Schema Response was created',
                    readOnly: false,
                  }),
                ),
                date_modified: Type.Optional(
                  Type.Integer({
                    description: 'The date the Schema Response was most recently changed.',
                    readOnly: false,
                  }),
                ),
                date_submitted: Type.Optional(
                  Type.Integer({
                    description: 'The date the Schema Response was submitted for approval.',
                    readOnly: false,
                  }),
                ),
                is_original_response: Type.Optional(
                  Type.Boolean({
                    description:
                      'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                    readOnly: false,
                  }),
                ),
                is_pending_current_user_approval: Type.Optional(
                  Type.Boolean({
                    description:
                      'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                    readOnly: false,
                  }),
                ),
                reviews_state: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('initial'),
                      Type.Literal('in_progress'),
                      Type.Literal('approved'),
                      Type.Literal('pending_moderation'),
                    ],
                    {
                      description:
                        'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                      readOnly: false,
                    },
                  ),
                ),
                revision_justification: Type.Optional(
                  Type.String({
                    description:
                      'A user provided string representing the reason a new Schema Response was needed.',
                    readOnly: false,
                  }),
                ),
                revision_responses: Type.Optional(
                  Type.Object(
                    {},
                    {
                      description:
                        'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                    },
                  ),
                ),
                updated_response_keys: Type.Optional(
                  Type.Array(Type.Any(), {
                    description:
                      'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                    readOnly: true,
                  }),
                ),
              },
              { description: 'The properties of the Schema Response.', readOnly: false },
            ),
            id: Type.Optional(
              Type.String({
                description: 'The unique identifier of the Schema Response.',
                readOnly: true,
              }),
            ),
            links: Type.Optional(
              Type.Object(
                {
                  self: Type.Optional(
                    Type.String({
                      description: 'A link to the detail page for a Schema Response.',
                      readOnly: false,
                    }),
                  ),
                },
                {
                  description: 'URLs to alternative representations of the Schema Response entity.',
                  readOnly: false,
                },
              ),
            ),
            relationships: Type.Optional(
              Type.Object(
                {
                  actions: Type.Optional(
                    Type.String({
                      description:
                        'A link to the Registration Schema Actions endpoint for this Schema Response.',
                      readOnly: false,
                    }),
                  ),
                  initiated_by: Type.Optional(
                    Type.String({
                      description:
                        'A link to the User who initiated the creation of the Schema Response.',
                      readOnly: false,
                    }),
                  ),
                  registration: Type.Optional(
                    Type.String({
                      description: 'A link to the Registration for this Schema Response.',
                      readOnly: false,
                    }),
                  ),
                  registration_schema: Type.Optional(
                    Type.String({
                      description: 'A link to the Registration Schema for this Schema Response.',
                      readOnly: false,
                    }),
                  ),
                },
                {
                  description:
                    'Links to other entities or entity collections that have a relationship to the file entity.',
                  readOnly: false,
                },
              ),
            ),
            type: Type.String({
              description: 'The type identifier of the Schema Response (`schema-response`).',
              readOnly: false,
            }),
          },
          {
            examples: [
              {
                data: {
                  attributes: {
                    revision_justification: 'I made a mistake.',
                    revision_responses: { Q1: 'updated response' },
                  },
                  type: 'schema-responses',
                },
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id',
    describeRoute({
      description:
        "This retrieves a single Schema response using it's id.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      operationId: 'schema_responses_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      attributes: Type.Object(
                        {
                          date_created: Type.Optional(
                            Type.Integer({
                              description: 'The date the Schema Response was created',
                              readOnly: false,
                            }),
                          ),
                          date_modified: Type.Optional(
                            Type.Integer({
                              description:
                                'The date the Schema Response was most recently changed.',
                              readOnly: false,
                            }),
                          ),
                          date_submitted: Type.Optional(
                            Type.Integer({
                              description:
                                'The date the Schema Response was submitted for approval.',
                              readOnly: false,
                            }),
                          ),
                          is_original_response: Type.Optional(
                            Type.Boolean({
                              description:
                                'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                              readOnly: false,
                            }),
                          ),
                          is_pending_current_user_approval: Type.Optional(
                            Type.Boolean({
                              description:
                                'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                              readOnly: false,
                            }),
                          ),
                          reviews_state: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('initial'),
                                Type.Literal('in_progress'),
                                Type.Literal('approved'),
                                Type.Literal('pending_moderation'),
                              ],
                              {
                                description:
                                  'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                                readOnly: false,
                              },
                            ),
                          ),
                          revision_justification: Type.Optional(
                            Type.String({
                              description:
                                'A user provided string representing the reason a new Schema Response was needed.',
                              readOnly: false,
                            }),
                          ),
                          revision_responses: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                              },
                            ),
                          ),
                          updated_response_keys: Type.Optional(
                            Type.Array(Type.Any(), {
                              description:
                                'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                              readOnly: true,
                            }),
                          ),
                        },
                        { description: 'The properties of the Schema Response.', readOnly: false },
                      ),
                      id: Type.Optional(
                        Type.String({
                          description: 'The unique identifier of the Schema Response.',
                          readOnly: true,
                        }),
                      ),
                      links: Type.Optional(
                        Type.Object(
                          {
                            self: Type.Optional(
                              Type.String({
                                description: 'A link to the detail page for a Schema Response.',
                                readOnly: false,
                              }),
                            ),
                          },
                          {
                            description:
                              'URLs to alternative representations of the Schema Response entity.',
                            readOnly: false,
                          },
                        ),
                      ),
                      relationships: Type.Optional(
                        Type.Object(
                          {
                            actions: Type.Optional(
                              Type.String({
                                description:
                                  'A link to the Registration Schema Actions endpoint for this Schema Response.',
                                readOnly: false,
                              }),
                            ),
                            initiated_by: Type.Optional(
                              Type.String({
                                description:
                                  'A link to the User who initiated the creation of the Schema Response.',
                                readOnly: false,
                              }),
                            ),
                            registration: Type.Optional(
                              Type.String({
                                description: 'A link to the Registration for this Schema Response.',
                                readOnly: false,
                              }),
                            ),
                            registration_schema: Type.Optional(
                              Type.String({
                                description:
                                  'A link to the Registration Schema for this Schema Response.',
                                readOnly: false,
                              }),
                            ),
                          },
                          {
                            description:
                              'Links to other entities or entity collections that have a relationship to the file entity.',
                            readOnly: false,
                          },
                        ),
                      ),
                      type: Type.String({
                        description:
                          'The type identifier of the Schema Response (`schema-response`).',
                        readOnly: false,
                      }),
                    },
                    {
                      examples: [
                        {
                          data: {
                            attributes: {
                              revision_justification: 'I made a mistake.',
                              revision_responses: { Q1: 'updated response' },
                            },
                            type: 'schema-responses',
                          },
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        date_created: '2021-12-13T19:31:42.058Z',
                        date_modified: '2021-12-13T19:53:05.015Z',
                        date_submitted: '2021-12-13T19:53:02.837Z',
                        is_original_response: false,
                        is_pending_current_user_approval: false,
                        reviews_state: 'approved',
                        revision_justification: 'I made a mistake',
                        revision_responses: { q1: 'Answer 1', q2: 'Answer 2' },
                      },
                      id: '61b79f9eadbb5701424a2d5e',
                      links: {
                        self: 'https://api.osf.io/v2/schema_responses/61b79f9eadbb5701424a2d5e/',
                      },
                      relationships: {
                        actions: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/schema_responses/61b79f9eadbb5701424a2d5e/actions/',
                              meta: {},
                            },
                          },
                        },
                        initiated_by: {
                          links: {
                            data: { id: 'swrv7', type: 'users' },
                            related: { href: 'https://api.osf.io/v2/users/swrv7/', meta: {} },
                          },
                        },
                        registration: {
                          links: {
                            data: { id: 'jxtek', type: 'registration' },
                            related: {
                              href: 'https://api.osf.io/v2/registrations/jxtek/',
                              meta: {},
                            },
                          },
                        },
                        registration_schema: {
                          links: {
                            data: { id: '5e795fc0d2833800195735d0', type: 'registration-schemas' },
                            related: {
                              href: 'https://api.osf.io/v2/schemas/registrations/5e795fc0d2833800195735d0/',
                              meta: {},
                            },
                          },
                        },
                      },
                      type: 'registration-schemas',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a Schema Response',
      tags: ['Schema Responses'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ schema_response_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schema_responses/:schema_response_id',
    describeRoute({
      description:
        'This endpoint deletes a new Schema Response. Schema Responses can only be deleted in the `in_progress` state. Once a Schema Response is transitioned to an `approved` it is immutable and another Schema Response must be created to update the Schema Response for that registration.\n#### Returns\nReturns a JSON object with a `data` key containing an updated representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'schema_response_delete',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete a Incomplete Schema Response',
      tags: ['Schema Responses'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ schema_response_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schema_responses/:schema_response_id',
    describeRoute({
      description:
        'Patching to this endpoint allows one to directly edit the revision responses on the Schema Response of a Registration if that Schema Response is in an `in_progress` state.\n#### Returns\nReturns a JSON object with a `data` key containing an updated representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'schema_response_patch',
      responses: {
        '201': {
          content: {
            '*/*': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      attributes: Type.Object(
                        {
                          date_created: Type.Optional(
                            Type.Integer({
                              description: 'The date the Schema Response was created',
                              readOnly: false,
                            }),
                          ),
                          date_modified: Type.Optional(
                            Type.Integer({
                              description:
                                'The date the Schema Response was most recently changed.',
                              readOnly: false,
                            }),
                          ),
                          date_submitted: Type.Optional(
                            Type.Integer({
                              description:
                                'The date the Schema Response was submitted for approval.',
                              readOnly: false,
                            }),
                          ),
                          is_original_response: Type.Optional(
                            Type.Boolean({
                              description:
                                'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                              readOnly: false,
                            }),
                          ),
                          is_pending_current_user_approval: Type.Optional(
                            Type.Boolean({
                              description:
                                'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                              readOnly: false,
                            }),
                          ),
                          reviews_state: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('initial'),
                                Type.Literal('in_progress'),
                                Type.Literal('approved'),
                                Type.Literal('pending_moderation'),
                              ],
                              {
                                description:
                                  'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                                readOnly: false,
                              },
                            ),
                          ),
                          revision_justification: Type.Optional(
                            Type.String({
                              description:
                                'A user provided string representing the reason a new Schema Response was needed.',
                              readOnly: false,
                            }),
                          ),
                          revision_responses: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                              },
                            ),
                          ),
                          updated_response_keys: Type.Optional(
                            Type.Array(Type.Any(), {
                              description:
                                'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                              readOnly: true,
                            }),
                          ),
                        },
                        { description: 'The properties of the Schema Response.', readOnly: false },
                      ),
                      id: Type.Optional(
                        Type.String({
                          description: 'The unique identifier of the Schema Response.',
                          readOnly: true,
                        }),
                      ),
                      links: Type.Optional(
                        Type.Object(
                          {
                            self: Type.Optional(
                              Type.String({
                                description: 'A link to the detail page for a Schema Response.',
                                readOnly: false,
                              }),
                            ),
                          },
                          {
                            description:
                              'URLs to alternative representations of the Schema Response entity.',
                            readOnly: false,
                          },
                        ),
                      ),
                      relationships: Type.Optional(
                        Type.Object(
                          {
                            actions: Type.Optional(
                              Type.String({
                                description:
                                  'A link to the Registration Schema Actions endpoint for this Schema Response.',
                                readOnly: false,
                              }),
                            ),
                            initiated_by: Type.Optional(
                              Type.String({
                                description:
                                  'A link to the User who initiated the creation of the Schema Response.',
                                readOnly: false,
                              }),
                            ),
                            registration: Type.Optional(
                              Type.String({
                                description: 'A link to the Registration for this Schema Response.',
                                readOnly: false,
                              }),
                            ),
                            registration_schema: Type.Optional(
                              Type.String({
                                description:
                                  'A link to the Registration Schema for this Schema Response.',
                                readOnly: false,
                              }),
                            ),
                          },
                          {
                            description:
                              'Links to other entities or entity collections that have a relationship to the file entity.',
                            readOnly: false,
                          },
                        ),
                      ),
                      type: Type.String({
                        description:
                          'The type identifier of the Schema Response (`schema-response`).',
                        readOnly: false,
                      }),
                    },
                    {
                      examples: [
                        {
                          data: {
                            attributes: {
                              revision_justification: 'I made a mistake.',
                              revision_responses: { Q1: 'updated response' },
                            },
                            type: 'schema-responses',
                          },
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        date_created: '2021-12-13T19:31:42.058Z',
                        date_modified: '2021-12-13T19:53:05.015Z',
                        date_submitted: '2021-12-13T19:53:02.837Z',
                        is_original_response: false,
                        is_pending_current_user_approval: false,
                        reviews_state: 'in_progress',
                        revision_justification: 'I made a mistake',
                        revision_responses: { q1: 'updated respons', q2: 'Answer 2' },
                      },
                      id: '61b79f9eadbb5701424a2d5e',
                      links: {
                        self: 'https://api.osf.io/v2/schema_responses/61b79f9eadbb5701424a2d5e/',
                      },
                      relationships: {
                        actions: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/schema_responses/61b79f9eadbb5701424a2d5e/actions/',
                              meta: {},
                            },
                          },
                        },
                        initiated_by: {
                          links: {
                            data: { id: 'swrv7', type: 'users' },
                            related: { href: 'https://api.osf.io/v2/users/swrv7/', meta: {} },
                          },
                        },
                        registration: {
                          links: {
                            data: { id: 'jxtek', type: 'registration' },
                            related: {
                              href: 'https://api.osf.io/v2/registrations/jxtek/',
                              meta: {},
                            },
                          },
                        },
                        registration_schema: {
                          links: {
                            data: { id: '5e795fc0d2833800195735d0', type: 'registration-schemas' },
                            related: {
                              href: 'https://api.osf.io/v2/schemas/registrations/5e795fc0d2833800195735d0/',
                              meta: {},
                            },
                          },
                        },
                      },
                      type: 'registration-schemas',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: "Update a Registration's Schema Response",
      tags: ['Schema Responses'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ schema_response_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            attributes: Type.Object(
              {
                date_created: Type.Optional(
                  Type.Integer({
                    description: 'The date the Schema Response was created',
                    readOnly: false,
                  }),
                ),
                date_modified: Type.Optional(
                  Type.Integer({
                    description: 'The date the Schema Response was most recently changed.',
                    readOnly: false,
                  }),
                ),
                date_submitted: Type.Optional(
                  Type.Integer({
                    description: 'The date the Schema Response was submitted for approval.',
                    readOnly: false,
                  }),
                ),
                is_original_response: Type.Optional(
                  Type.Boolean({
                    description:
                      'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                    readOnly: false,
                  }),
                ),
                is_pending_current_user_approval: Type.Optional(
                  Type.Boolean({
                    description:
                      'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                    readOnly: false,
                  }),
                ),
                reviews_state: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('initial'),
                      Type.Literal('in_progress'),
                      Type.Literal('approved'),
                      Type.Literal('pending_moderation'),
                    ],
                    {
                      description:
                        'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                      readOnly: false,
                    },
                  ),
                ),
                revision_justification: Type.Optional(
                  Type.String({
                    description:
                      'A user provided string representing the reason a new Schema Response was needed.',
                    readOnly: false,
                  }),
                ),
                revision_responses: Type.Optional(
                  Type.Object(
                    {},
                    {
                      description:
                        'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                    },
                  ),
                ),
                updated_response_keys: Type.Optional(
                  Type.Array(Type.Any(), {
                    description:
                      'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                    readOnly: true,
                  }),
                ),
              },
              { description: 'The properties of the Schema Response.', readOnly: false },
            ),
            id: Type.Optional(
              Type.String({
                description: 'The unique identifier of the Schema Response.',
                readOnly: true,
              }),
            ),
            links: Type.Optional(
              Type.Object(
                {
                  self: Type.Optional(
                    Type.String({
                      description: 'A link to the detail page for a Schema Response.',
                      readOnly: false,
                    }),
                  ),
                },
                {
                  description: 'URLs to alternative representations of the Schema Response entity.',
                  readOnly: false,
                },
              ),
            ),
            relationships: Type.Optional(
              Type.Object(
                {
                  actions: Type.Optional(
                    Type.String({
                      description:
                        'A link to the Registration Schema Actions endpoint for this Schema Response.',
                      readOnly: false,
                    }),
                  ),
                  initiated_by: Type.Optional(
                    Type.String({
                      description:
                        'A link to the User who initiated the creation of the Schema Response.',
                      readOnly: false,
                    }),
                  ),
                  registration: Type.Optional(
                    Type.String({
                      description: 'A link to the Registration for this Schema Response.',
                      readOnly: false,
                    }),
                  ),
                  registration_schema: Type.Optional(
                    Type.String({
                      description: 'A link to the Registration Schema for this Schema Response.',
                      readOnly: false,
                    }),
                  ),
                },
                {
                  description:
                    'Links to other entities or entity collections that have a relationship to the file entity.',
                  readOnly: false,
                },
              ),
            ),
            type: Type.String({
              description: 'The type identifier of the Schema Response (`schema-response`).',
              readOnly: false,
            }),
          },
          {
            examples: [
              {
                data: {
                  attributes: {
                    revision_justification: 'I made a mistake.',
                    revision_responses: { Q1: 'updated response' },
                  },
                  type: 'schema-responses',
                },
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/actions/',
    describeRoute({
      description:
        'This retrieves a paginated list of all Schema Response Actions created for a Schema Response.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response Actions, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'schema_response_action_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    attributes: Type.Optional(
                      Type.Object(
                        {
                          auto: Type.Optional(
                            Type.Boolean({
                              description:
                                'Bool of representing whether a user created the action.',
                              readOnly: true,
                            }),
                          ),
                          comment: Type.Optional(
                            Type.String({
                              description: 'A comment made explaining the reasoning of the action.',
                              readOnly: true,
                            }),
                          ),
                          date_created: Type.Optional(
                            Type.String({
                              description: 'The date the action was created.',
                              readOnly: true,
                            }),
                          ),
                          from_state: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('initial'),
                                Type.Literal('in_progress'),
                                Type.Literal('approved'),
                                Type.Literal('pending_moderation'),
                              ],
                              {
                                description:
                                  'The name of the state of the Schema Response prior to the creation of the action.',
                                readOnly: false,
                              },
                            ),
                          ),
                          to_state: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('in_progress'),
                                Type.Literal('approved'),
                                Type.Literal('pending_moderation'),
                              ],
                              {
                                description:
                                  'The name of the state of the Schema Response after the creation of the action',
                                readOnly: false,
                              },
                            ),
                          ),
                          trigger: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('submit'),
                                Type.Literal('approve'),
                                Type.Literal('accept'),
                                Type.Literal('admin_reject'),
                                Type.Literal('moderator_reject'),
                              ],
                              {
                                description: 'The name of the trigger that caused the action.',
                                readOnly: false,
                              },
                            ),
                          ),
                          visible: Type.Optional(
                            Type.Boolean({
                              description: 'Bool of representing whether the action is visible.',
                              readOnly: true,
                            }),
                          ),
                        },
                        { readOnly: true },
                      ),
                    ),
                    id: Type.Optional(
                      Type.String({
                        description: 'The unique identifier of the Schema Response Action.',
                        readOnly: true,
                      }),
                    ),
                    links: Type.Optional(
                      Type.Object(
                        {
                          self: Type.Optional(
                            Type.String({
                              description: 'A link to the detail page for a Registration Schema.',
                              readOnly: true,
                            }),
                          ),
                        },
                        {
                          description:
                            'URLs to alternative representations of the Registration Schema entity.',
                          readOnly: true,
                        },
                      ),
                    ),
                    relationships: Type.Optional(
                      Type.Object(
                        {
                          creator: Type.Optional(
                            Type.String({
                              description: 'A link to the node the file is on.',
                              readOnly: true,
                            }),
                          ),
                          target: Type.Optional(
                            Type.String({
                              description: 'A link to the node the file is on.',
                              readOnly: true,
                            }),
                          ),
                        },
                        {
                          description:
                            'Links to other entities or entity collections that have a relationship to the Schema Response Action entity.',
                          readOnly: true,
                        },
                      ),
                    ),
                    type: Type.Optional(
                      Type.String({
                        description:
                          'The type identifier of the Schema Response Action (`schema-response-actions`).',
                        readOnly: true,
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        attributes: {
                          auto: false,
                          comment: '',
                          date_created: '2021-12-15T13:17:21.845573Z',
                          date_modified: '2021-12-15T13:17:21.845622Z',
                          from_state: 'in_progress',
                          to_state: 'unapproved',
                          trigger: 'submit',
                          visible: true,
                        },
                        embeds: {
                          creator: {
                            data: {
                              attributes: {
                                active: true,
                                date_registered: '2017-02-02T21:32:45.495000Z',
                                education: [],
                                employment: [
                                  {
                                    department: 'Social Neuroscience Lab',
                                    endMonth: 0,
                                    endYear: '',
                                    institution:
                                      'Institute of Psychology, Polish Academy of Sciences',
                                    ongoing: true,
                                    startMonth: 9,
                                    startYear: '2016',
                                    title: 'Head',
                                  },
                                ],
                                family_name: 'Okruszek',
                                full_name: 'Lukasz Okruszek',
                                given_name: 'Łukasz',
                                locale: 'pl',
                                middle_names: '',
                                social: {
                                  academiaInstitution: '',
                                  academiaProfileID: '',
                                  baiduScholar: '',
                                  github: [],
                                  impactStory: '',
                                  linkedIn: [],
                                  orcid: '0000-0002-7136-2864',
                                  profileWebsites: [],
                                  researchGate: 'Lukasz-Okruszek',
                                  researcherId: '',
                                  scholar: 'CHyWD84AAAAJ&amp;hl',
                                  ssrn: '',
                                  twitter: [],
                                },
                                suffix: '',
                                timezone: 'Europe/Budapest',
                              },
                              id: 'zfsr2',
                              links: {
                                html: 'https://osf.io/zfsr2/',
                                profile_image:
                                  'https://secure.gravatar.com/avatar/8a25f4601ac997f113b3145aa5cf907e?d=identicon',
                                self: 'https://api.osf.io/v2/users/zfsr2/',
                              },
                              relationships: {
                                groups: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/zfsr2/groups/',
                                      meta: {},
                                    },
                                  },
                                },
                                institutions: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/zfsr2/institutions/',
                                      meta: {},
                                    },
                                    self: {
                                      href: 'https://api.osf.io/v2/users/zfsr2/relationships/institutions/',
                                      meta: {},
                                    },
                                  },
                                },
                                nodes: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/zfsr2/nodes/',
                                      meta: {},
                                    },
                                  },
                                },
                                preprints: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/zfsr2/preprints/',
                                      meta: {},
                                    },
                                  },
                                },
                                quickfiles: {
                                  links: {
                                    download: {
                                      href: 'https://files.osf.io/v1/resources/ytg45jbs3r/providers/osfstorage/?zip=',
                                      meta: {},
                                    },
                                    related: {
                                      href: 'https://api.osf.io/v2/users/zfsr2/quickfiles/',
                                      meta: {},
                                    },
                                    upload: {
                                      href: 'https://files.osf.io/v1/resources/ytg45jbs3r/providers/osfstorage/',
                                      meta: {},
                                    },
                                  },
                                },
                                registrations: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/zfsr2/registrations/',
                                      meta: {},
                                    },
                                  },
                                },
                              },
                              type: 'users',
                            },
                          },
                        },
                        id: '61b9eae1a7d8ac025c4c46d3',
                        links: { self: 'https://api.osf.io/v2/actions/61b9eae1a7d8ac025c4c46d3/' },
                        relationships: {
                          creator: {
                            data: { id: 'zfsr2', type: 'users' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/zfsr2/', meta: {} },
                            },
                          },
                          target: {
                            data: { id: '61b9cd62eb66180215222669', type: 'schema_responses' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/schema_responses/61b9cd62eb66180215222669/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'schema-response-actions',
                      },
                      {
                        attributes: {
                          auto: false,
                          comment: '',
                          date_created: '2021-12-15T13:17:37.195568Z',
                          date_modified: '2021-12-15T13:17:37.195597Z',
                          from_state: 'unapproved',
                          to_state: 'approved',
                          trigger: 'approve',
                          visible: true,
                        },
                        embeds: {
                          creator: {
                            data: {
                              attributes: {
                                active: true,
                                date_registered: '2017-02-02T21:32:45.495000Z',
                                education: [],
                                employment: [
                                  {
                                    department: 'Denfense',
                                    endMonth: 0,
                                    endYear: '',
                                    institution: 'Institute of the Stars',
                                    ongoing: true,
                                    startMonth: 9,
                                    startYear: '2017',
                                    title: 'Developer',
                                  },
                                ],
                                family_name: 'User',
                                full_name: 'Test User',
                                given_name: 'Test',
                                locale: 'pl',
                                middle_names: '',
                                social: {
                                  academiaInstitution: '',
                                  academiaProfileID: '',
                                  baiduScholar: '',
                                  github: [],
                                  impactStory: '',
                                  linkedIn: [],
                                  orcid: '0000-0002-7136-286X',
                                  profileWebsites: [],
                                  researchGate: 'test-user',
                                  researcherId: '',
                                  scholar: '',
                                  ssrn: '',
                                  twitter: [],
                                },
                                suffix: '',
                                timezone: 'Europe/Budapest',
                              },
                              id: 'zfsr2',
                              links: {
                                html: 'https://osf.io/zfsr2/',
                                profile_image:
                                  'https://secure.gravatar.com/avatar/8a25f4601ac997f113b3145aa5cf907e?d=identicon',
                                self: 'https://api.osf.io/v2/users/sfsr2/',
                              },
                              relationships: {
                                groups: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/sfsr2/groups/',
                                      meta: {},
                                    },
                                  },
                                },
                                institutions: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/sfsr2/institutions/',
                                      meta: {},
                                    },
                                    self: {
                                      href: 'https://api.osf.io/v2/users/sfsr2/relationships/institutions/',
                                      meta: {},
                                    },
                                  },
                                },
                                nodes: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/sfsr2/nodes/',
                                      meta: {},
                                    },
                                  },
                                },
                                preprints: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/sfsr2/preprints/',
                                      meta: {},
                                    },
                                  },
                                },
                                quickfiles: {
                                  links: {
                                    download: {
                                      href: 'https://files.osf.io/v1/resources/ytg45jbs3r/providers/osfstorage/?zip=',
                                      meta: {},
                                    },
                                    related: {
                                      href: 'https://api.osf.io/v2/users/sfsr2/quickfiles/',
                                      meta: {},
                                    },
                                    upload: {
                                      href: 'https://files.osf.io/v1/resources/ytg45jbs3r/providers/osfstorage/',
                                      meta: {},
                                    },
                                  },
                                },
                                registrations: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/sfsr2/registrations/',
                                      meta: {},
                                    },
                                  },
                                },
                              },
                              type: 'users',
                            },
                          },
                        },
                        id: '61b9eaf13cddaa026ef7245d',
                        links: { self: 'https://api.osf.io/v2/actions/61b9eaf13cddaa026ef7245d/' },
                        relationships: {
                          creator: {
                            data: { id: 'zfsr2', type: 'users' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/zfsr2/', meta: {} },
                            },
                          },
                          target: {
                            data: { id: '61b9cd62eb66180215222669', type: 'schema_responses' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/schema_responses/61b9cd62eb66180215222669/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'schema-response-actions',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      next: null,
                      prev: null,
                      self: 'https://api.osf.io/v2/schema_responses/61b9cd62eb66180215222669/actions/',
                    },
                    meta: { per_page: 10, total: 2, version: '2.20' },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a list of Schema Response Actions for a Schema Response',
      tags: ['Schema Response Actions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ schema_response_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema_responses/:schema_response_id/actions/',
    describeRoute({
      description:
        'This creates a new Schema Response Action in order to trigger a state transition for a Schema Response.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response Actions, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      responses: { '201': { description: 'OK' } },
      summary: 'Create a new Schema Response Action',
      tags: ['Schema Response Actions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ schema_response_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/actions/:schema_response_action_id',
    describeRoute({
      description:
        "Retrieves a Schema Response Action by it's ID.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response Actions, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    attributes: Type.Optional(
                      Type.Object(
                        {
                          auto: Type.Optional(
                            Type.Boolean({
                              description:
                                'Bool of representing whether a user created the action.',
                              readOnly: true,
                            }),
                          ),
                          comment: Type.Optional(
                            Type.String({
                              description: 'A comment made explaining the reasoning of the action.',
                              readOnly: true,
                            }),
                          ),
                          date_created: Type.Optional(
                            Type.String({
                              description: 'The date the action was created.',
                              readOnly: true,
                            }),
                          ),
                          from_state: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('initial'),
                                Type.Literal('in_progress'),
                                Type.Literal('approved'),
                                Type.Literal('pending_moderation'),
                              ],
                              {
                                description:
                                  'The name of the state of the Schema Response prior to the creation of the action.',
                                readOnly: false,
                              },
                            ),
                          ),
                          to_state: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('in_progress'),
                                Type.Literal('approved'),
                                Type.Literal('pending_moderation'),
                              ],
                              {
                                description:
                                  'The name of the state of the Schema Response after the creation of the action',
                                readOnly: false,
                              },
                            ),
                          ),
                          trigger: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('submit'),
                                Type.Literal('approve'),
                                Type.Literal('accept'),
                                Type.Literal('admin_reject'),
                                Type.Literal('moderator_reject'),
                              ],
                              {
                                description: 'The name of the trigger that caused the action.',
                                readOnly: false,
                              },
                            ),
                          ),
                          visible: Type.Optional(
                            Type.Boolean({
                              description: 'Bool of representing whether the action is visible.',
                              readOnly: true,
                            }),
                          ),
                        },
                        { readOnly: true },
                      ),
                    ),
                    id: Type.Optional(
                      Type.String({
                        description: 'The unique identifier of the Schema Response Action.',
                        readOnly: true,
                      }),
                    ),
                    links: Type.Optional(
                      Type.Object(
                        {
                          self: Type.Optional(
                            Type.String({
                              description: 'A link to the detail page for a Registration Schema.',
                              readOnly: true,
                            }),
                          ),
                        },
                        {
                          description:
                            'URLs to alternative representations of the Registration Schema entity.',
                          readOnly: true,
                        },
                      ),
                    ),
                    relationships: Type.Optional(
                      Type.Object(
                        {
                          creator: Type.Optional(
                            Type.String({
                              description: 'A link to the node the file is on.',
                              readOnly: true,
                            }),
                          ),
                          target: Type.Optional(
                            Type.String({
                              description: 'A link to the node the file is on.',
                              readOnly: true,
                            }),
                          ),
                        },
                        {
                          description:
                            'Links to other entities or entity collections that have a relationship to the Schema Response Action entity.',
                          readOnly: true,
                        },
                      ),
                    ),
                    type: Type.Optional(
                      Type.String({
                        description:
                          'The type identifier of the Schema Response Action (`schema-response-actions`).',
                        readOnly: true,
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        auto: false,
                        comment: '',
                        date_created: '2021-12-15T13:17:21.845573Z',
                        date_modified: '2021-12-15T13:17:21.845622Z',
                        from_state: 'in_progress',
                        to_state: 'unapproved',
                        trigger: 'submit',
                        visible: true,
                      },
                      embeds: {
                        creator: {
                          data: {
                            attributes: {
                              active: true,
                              date_registered: '2017-02-02T21:32:45.495000Z',
                              education: [],
                              employment: [
                                {
                                  department: 'Social Neuroscience Lab',
                                  endMonth: 0,
                                  endYear: '',
                                  institution:
                                    'Institute of Psychology, Polish Academy of Sciences',
                                  ongoing: true,
                                  startMonth: 9,
                                  startYear: '2016',
                                  title: 'Head',
                                },
                              ],
                              family_name: 'Okruszek',
                              full_name: 'Lukasz Okruszek',
                              given_name: 'Łukasz',
                              locale: 'pl',
                              middle_names: '',
                              social: {
                                academiaInstitution: '',
                                academiaProfileID: '',
                                baiduScholar: '',
                                github: [],
                                impactStory: '',
                                linkedIn: [],
                                orcid: '0000-0002-7136-2864',
                                profileWebsites: [],
                                researchGate: 'Lukasz-Okruszek',
                                researcherId: '',
                                scholar: 'CHyWD84AAAAJ&amp;hl',
                                ssrn: '',
                                twitter: [],
                              },
                              suffix: '',
                              timezone: 'Europe/Budapest',
                            },
                            id: 'zfsr2',
                            links: {
                              html: 'https://osf.io/zfsr2/',
                              profile_image:
                                'https://secure.gravatar.com/avatar/8a25f4601ac997f113b3145aa5cf907e?d=identicon',
                              self: 'https://api.osf.io/v2/users/zfsr2/',
                            },
                            relationships: {
                              groups: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/zfsr2/groups/',
                                    meta: {},
                                  },
                                },
                              },
                              institutions: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/zfsr2/institutions/',
                                    meta: {},
                                  },
                                  self: {
                                    href: 'https://api.osf.io/v2/users/zfsr2/relationships/institutions/',
                                    meta: {},
                                  },
                                },
                              },
                              nodes: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/zfsr2/nodes/',
                                    meta: {},
                                  },
                                },
                              },
                              preprints: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/zfsr2/preprints/',
                                    meta: {},
                                  },
                                },
                              },
                              quickfiles: {
                                links: {
                                  download: {
                                    href: 'https://files.osf.io/v1/resources/ytg45jbs3r/providers/osfstorage/?zip=',
                                    meta: {},
                                  },
                                  related: {
                                    href: 'https://api.osf.io/v2/users/zfsr2/quickfiles/',
                                    meta: {},
                                  },
                                  upload: {
                                    href: 'https://files.osf.io/v1/resources/ytg45jbs3r/providers/osfstorage/',
                                    meta: {},
                                  },
                                },
                              },
                              registrations: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/zfsr2/registrations/',
                                    meta: {},
                                  },
                                },
                              },
                            },
                            type: 'users',
                          },
                        },
                        links: { self: 'https://api.osf.io/v2/actions/61b9eae1a7d8ac025c4c46d3/' },
                      },
                      id: '61b9eae1a7d8ac025c4c46d3',
                      relationships: {
                        creator: {
                          data: { id: 'zfsr2', type: 'users' },
                          links: {
                            related: { href: 'https://api.osf.io/v2/users/zfsr2/', meta: {} },
                          },
                        },
                        target: {
                          data: { id: '61b9cd62eb66180215222669', type: 'schema_responses' },
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/schema_responses/61b9cd62eb66180215222669/',
                              meta: {},
                            },
                          },
                        },
                      },
                      type: 'schema-response-actions',
                    },
                    links: {
                      first: null,
                      last: null,
                      next: null,
                      prev: null,
                      self: 'https://api.osf.io/v2/schema_responses/61b9cd62eb66180215222669/actions/',
                    },
                    meta: { per_page: 10, total: 2, version: '2.20' },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'A Schema Response Action from a Schema Response',
      tags: ['Schema Response Actions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          schema_response_id: Type.String(),
          schema_response_action_id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/schema_blocks/',
    describeRoute({
      description:
        'This returns a list of all the Registration Schema Blocks are contained in Registration Schema.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Registration Schemas, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'schema_response_blocks_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    attributes: Type.Optional(
                      Type.Object(
                        {
                          block_type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('page-heading'),
                                Type.Literal('section-heading'),
                                Type.Literal('subsection-heading'),
                                Type.Literal('paragraph'),
                                Type.Literal('question-label'),
                                Type.Literal('short-text-input'),
                                Type.Literal('long-text-input'),
                                Type.Literal('file-input'),
                                Type.Literal('contributors-input'),
                                Type.Literal('single-select-input'),
                                Type.Literal('multi-select-input'),
                                Type.Literal('select-input-option'),
                                Type.Literal('select-other-option'),
                              ],
                              {
                                description:
                                  'A string that represents the type of input that the schema will take and the UI element that appears to the user on the frontend.',
                                readOnly: true,
                              },
                            ),
                          ),
                          display_text: Type.Optional(
                            Type.String({
                              description:
                                'The text that will accompany the UI element displayed on this Registration Schema Block.',
                              readOnly: true,
                            }),
                          ),
                          example_text: Type.Optional(
                            Type.String({
                              description:
                                'The text that will accompany the UI element displayed on this Registration Schema Block.',
                              readOnly: true,
                            }),
                          ),
                          index: Type.Optional(
                            Type.Integer({
                              description:
                                'Integer beginning at zero that represents the order of Registration Schema Block in the Registration Schema.',
                              readOnly: true,
                            }),
                          ),
                          registration_response_key: Type.Optional(
                            Type.String({
                              description:
                                "This string is the the block key for the Registration Schema Block's corresponding block on the Schema Response.",
                              readOnly: true,
                            }),
                          ),
                          required: Type.Optional(
                            Type.Boolean({
                              description:
                                'Bool that represents if this field is required for creation of a Schema Response.',
                              readOnly: true,
                            }),
                          ),
                          schema_block_group_key: Type.Optional(
                            Type.String({
                              description:
                                'This string indicates if a block is part of a block group, block groups may contain the different options dropdown menu or a group of inputs and display elements that are validated together.',
                              readOnly: true,
                            }),
                          ),
                        },
                        {
                          description: 'The attributes of the Registration Schema Block.',
                          readOnly: true,
                        },
                      ),
                    ),
                    id: Type.Optional(
                      Type.String({
                        description: 'The unique identifier of the Registration Schema Block.',
                        readOnly: true,
                      }),
                    ),
                    links: Type.Optional(
                      Type.Object(
                        {
                          self: Type.Optional(
                            Type.String({
                              description:
                                'A link to the detail page for a Registration Schema Block.',
                              readOnly: true,
                            }),
                          ),
                        },
                        {
                          description:
                            'URLs to alternative representations of the  Registration Schema Block.',
                          readOnly: true,
                        },
                      ),
                    ),
                    relationships: Type.Optional(
                      Type.Object(
                        {
                          schema: Type.Optional(
                            Type.String({
                              description:
                                'A link to the schema the the Registration Schema Block is on.',
                              readOnly: true,
                            }),
                          ),
                        },
                        {
                          description:
                            'Links to other entities or entity collections that have a relationship to the Schema Response Action.',
                          readOnly: true,
                        },
                      ),
                    ),
                    type: Type.Optional(
                      Type.String({
                        description:
                          'The type identifier of the Registration Schema Block (`schema-blocks`).',
                        readOnly: true,
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        attributes: {
                          block_type: 'page-heading',
                          display_text: 'Background and Study Intent',
                          help_text: '',
                          index: 0,
                          registration_response_key: null,
                          required: false,
                          schema_block_group_key: '',
                        },
                        id: '61b79f9eadbb5701424a2d5e',
                        links: {
                          self: 'https://api.osf.io/v2/schema_responses/61b79f9eadbb5701424a2d5e/',
                        },
                        relationships: {
                          schema: {
                            links: {
                              data: {
                                id: '6176c9d45e01f100091d4f94',
                                type: 'registration-schemas',
                              },
                              related: {
                                href: 'https://api.osf.io/v2/schemas/registrations/6176c9d45e01f100091d4f94/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'schema-blocks',
                      },
                      {
                        attributes: {
                          block_type: 'question-label',
                          display_text: 'Question 1',
                          help_text: 'I am a question',
                          index: 1,
                          registration_response_key: null,
                          required: false,
                          schema_block_group_key: '',
                        },
                        id: '61b79f9eadbb5701424a2d53',
                        links: {
                          self: 'https://api.osf.io/v2/schema_responses/61b79f9eadbb5701424a2d53/',
                        },
                        relationships: {
                          schema: {
                            links: {
                              data: {
                                id: '6176c9d45e01f100091d4f94',
                                type: 'registration-schemas',
                              },
                              related: {
                                href: 'https://api.osf.io/v2/schemas/registrations/6176c9d45e01f100091d4f94/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'schema-blocks',
                      },
                      {
                        attributes: {
                          block_type: 'long-text-input',
                          display_text: '',
                          help_text: '',
                          index: 2,
                          registration_response_key: 'Q1',
                          required: false,
                          schema_block_group_key: '',
                        },
                        id: '61b79f9eadbb5701424a2d53',
                        links: {
                          self: 'https://api.osf.io/v2/schema_responses/61b79f9eadbb5701424a2d53/',
                        },
                        relationships: {
                          schema: {
                            links: {
                              data: {
                                id: '6176c9d45e01f100091d4f94',
                                type: 'registration-schemas',
                              },
                              related: {
                                href: 'https://api.osf.io/v2/schemas/registrations/6176c9d45e01f100091d4f94/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'schema-blocks',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      next: null,
                      prev: null,
                      self: 'https://api.osf.io/v2/schemas/registrations/6176c9d45e01f100091d4f94/schema_blocks/',
                    },
                    meta: { per_page: 10, total: 3, version: 2.2 },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a list of Registration Schema Blocks for a Schema Response',
      tags: ['Registration Schema Blocks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ schema_response_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/schema_blocks/:schema_response_block_id',
    describeRoute({
      description:
        "This returns a Registration Schema Block by it's ID.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Registration Schemas, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    attributes: Type.Optional(
                      Type.Object(
                        {
                          block_type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('page-heading'),
                                Type.Literal('section-heading'),
                                Type.Literal('subsection-heading'),
                                Type.Literal('paragraph'),
                                Type.Literal('question-label'),
                                Type.Literal('short-text-input'),
                                Type.Literal('long-text-input'),
                                Type.Literal('file-input'),
                                Type.Literal('contributors-input'),
                                Type.Literal('single-select-input'),
                                Type.Literal('multi-select-input'),
                                Type.Literal('select-input-option'),
                                Type.Literal('select-other-option'),
                              ],
                              {
                                description:
                                  'A string that represents the type of input that the schema will take and the UI element that appears to the user on the frontend.',
                                readOnly: true,
                              },
                            ),
                          ),
                          display_text: Type.Optional(
                            Type.String({
                              description:
                                'The text that will accompany the UI element displayed on this Registration Schema Block.',
                              readOnly: true,
                            }),
                          ),
                          example_text: Type.Optional(
                            Type.String({
                              description:
                                'The text that will accompany the UI element displayed on this Registration Schema Block.',
                              readOnly: true,
                            }),
                          ),
                          index: Type.Optional(
                            Type.Integer({
                              description:
                                'Integer beginning at zero that represents the order of Registration Schema Block in the Registration Schema.',
                              readOnly: true,
                            }),
                          ),
                          registration_response_key: Type.Optional(
                            Type.String({
                              description:
                                "This string is the the block key for the Registration Schema Block's corresponding block on the Schema Response.",
                              readOnly: true,
                            }),
                          ),
                          required: Type.Optional(
                            Type.Boolean({
                              description:
                                'Bool that represents if this field is required for creation of a Schema Response.',
                              readOnly: true,
                            }),
                          ),
                          schema_block_group_key: Type.Optional(
                            Type.String({
                              description:
                                'This string indicates if a block is part of a block group, block groups may contain the different options dropdown menu or a group of inputs and display elements that are validated together.',
                              readOnly: true,
                            }),
                          ),
                        },
                        {
                          description: 'The attributes of the Registration Schema Block.',
                          readOnly: true,
                        },
                      ),
                    ),
                    id: Type.Optional(
                      Type.String({
                        description: 'The unique identifier of the Registration Schema Block.',
                        readOnly: true,
                      }),
                    ),
                    links: Type.Optional(
                      Type.Object(
                        {
                          self: Type.Optional(
                            Type.String({
                              description:
                                'A link to the detail page for a Registration Schema Block.',
                              readOnly: true,
                            }),
                          ),
                        },
                        {
                          description:
                            'URLs to alternative representations of the  Registration Schema Block.',
                          readOnly: true,
                        },
                      ),
                    ),
                    relationships: Type.Optional(
                      Type.Object(
                        {
                          schema: Type.Optional(
                            Type.String({
                              description:
                                'A link to the schema the the Registration Schema Block is on.',
                              readOnly: true,
                            }),
                          ),
                        },
                        {
                          description:
                            'Links to other entities or entity collections that have a relationship to the Schema Response Action.',
                          readOnly: true,
                        },
                      ),
                    ),
                    type: Type.Optional(
                      Type.String({
                        description:
                          'The type identifier of the Registration Schema Block (`schema-blocks`).',
                        readOnly: true,
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        block_type: 'page-heading',
                        display_text: 'Background and Study Intent',
                        help_text: '',
                        index: 0,
                        registration_response_key: null,
                        required: false,
                        schema_block_group_key: '',
                      },
                      id: '61b79f9eadbb5701424a2d5e',
                      links: {
                        self: 'https://api.osf.io/v2/schema_responses/61b79f9eadbb5701424a2d5e/',
                      },
                      relationships: {
                        schema: {
                          links: {
                            data: { id: '6176c9d45e01f100091d4f94', type: 'registration-schemas' },
                            related: {
                              href: 'https://api.osf.io/v2/schemas/registrations/6176c9d45e01f100091d4f94/',
                              meta: {},
                            },
                          },
                        },
                      },
                      type: 'schema-blocks',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a Registration Schema Block',
      tags: ['Registration Schema Blocks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ schema_response_id: Type.String(), schema_response_block_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
