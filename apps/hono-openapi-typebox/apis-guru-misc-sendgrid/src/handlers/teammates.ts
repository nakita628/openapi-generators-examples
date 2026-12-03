import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const teammatesHandler = new Hono()
  .get(
    '/teammates',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a list of all current Teammates.**\n\nYou can limit the number of results returned using the `limit` query paramater. To return results from a specific Teammate, use the `offset` paramter. The Response Headers will include pagination info.',
      operationId: 'GET_v3-teammates',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    results: [
                      {
                        address: '123 Acme St',
                        address2: '',
                        city: 'City',
                        company: 'ACME Inc.',
                        country: 'USA',
                        email: 'teammate1@example.com',
                        first_name: 'Jane',
                        is_admin: true,
                        last_name: 'Doe',
                        phone: '123-345-3453',
                        state: 'CA',
                        user_type: 'owner',
                        username: 'teammate1',
                        website: 'www.example.com',
                        zip: '12345',
                      },
                      {
                        address: '123 Acme St',
                        address2: '',
                        city: 'City',
                        company: 'ACME Inc.',
                        country: 'USA',
                        email: 'teammate2@example.com',
                        first_name: 'John',
                        is_admin: false,
                        last_name: 'Doe',
                        phone: '123-345-3453',
                        state: 'CA',
                        user_type: 'teammate',
                        username: 'teammate2',
                        website: 'www.example.com',
                        zip: '12345',
                      },
                      {
                        address: '123 Acme St',
                        address2: '',
                        city: 'City',
                        company: 'ACME Inc.',
                        country: 'USA',
                        email: 'teammate3@example.com',
                        first_name: 'Steve',
                        is_admin: true,
                        last_name: 'Doe',
                        phone: '123-345-3453',
                        state: 'CA',
                        user_type: 'admin',
                        username: 'teammate3',
                        website: 'www.example.com',
                        zip: '12345',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    result: Type.Optional(
                      Type.Array(
                        Type.Object({
                          address: Type.Optional(
                            Type.String({ description: "(optional) Teammate's address" }),
                          ),
                          address2: Type.Optional(
                            Type.String({ description: "(optional) Teammate's address" }),
                          ),
                          city: Type.Optional(
                            Type.String({ description: "(optional) Teammate's city" }),
                          ),
                          country: Type.Optional(
                            Type.String({ description: "(optional) Teammate's country" }),
                          ),
                          email: Type.Optional(Type.String({ description: "Teammate's email" })),
                          first_name: Type.Optional(
                            Type.String({ description: "Teammate's first name" }),
                          ),
                          is_admin: Type.Optional(
                            Type.Boolean({
                              description: 'Set to true if teammate has admin privileges',
                            }),
                          ),
                          last_name: Type.Optional(
                            Type.String({ description: "Teammate's last name" }),
                          ),
                          phone: Type.Optional(
                            Type.String({ description: "(optional) Teammate's phone number" }),
                          ),
                          state: Type.Optional(
                            Type.String({ description: "(optional) Teammate's state" }),
                          ),
                          user_type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('admin'),
                                Type.Literal('owner'),
                                Type.Literal('teammate'),
                              ],
                              {
                                description:
                                  'Indicate the type of user: owner user, teammate admin user, or normal teammate',
                              },
                            ),
                          ),
                          username: Type.Optional(
                            Type.String({ description: "Teammate's username" }),
                          ),
                          website: Type.Optional(
                            Type.String({ description: "(optional) Teammate's website" }),
                          ),
                          zip: Type.Optional(
                            Type.String({ description: "(optional) Teammate's zip" }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all teammates',
      tags: ['Teammates'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teammates',
    describeRoute({
      description:
        "**This endpoint allows you to invite a Teammate to your account via email.**\n\nYou can set a Teammate's initial permissions using the `scopes` array in the request body. Teammate's will receive a minimum set of scopes from Twilio SendGrid that are necessary for the Teammate to function.\n\n**Note:** A teammate invite will expire after 7 days, but you may resend the invitation at any time to reset the expiration date.",
      operationId: 'POST_v3-teammates',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    email: 'teammate1@example.com',
                    is_admin: false,
                    scopes: ['user.profile.read', 'user.profile.update'],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    email: Type.Optional(Type.String({ description: "Teammate's email address" })),
                    is_admin: Type.Optional(
                      Type.Boolean({
                        description: 'Set to true if teammate should have admin privileges',
                      }),
                    ),
                    scopes: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'Initial set of permissions to give to teammate if they accept the invite',
                      }),
                    ),
                    token: Type.Optional(Type.String({ description: 'Token to identify invite' })),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Invite teammate',
      tags: ['Teammates'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            email: Type.String({
              pattern: '^.*@.*\\..*',
              minLength: 5,
              maxLength: 255,
              description: "New teammate's email",
            }),
            is_admin: Type.Optional(
              Type.Boolean({
                description: 'Set to true if teammate should be an admin user',
                default: false,
              }),
            ),
            scopes: Type.Array(Type.String(), {
              description:
                'Set to specify list of scopes that teammate should have. Should be empty if teammate is an admin.',
            }),
          },
          {
            examples: [
              {
                email: 'teammate1@example.com',
                is_admin: false,
                scopes: ['user.profile.read', 'user.profile.update'],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teammates/pending',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a list of all pending Teammate invitations.**\n\nEach teammate invitation is valid for 7 days. Users may resend the invitation to refresh the expiration date.',
      operationId: 'GET_v3-teammates-pending',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    result: [
                      {
                        email: 'user1@example.com',
                        expiration_date: 1456424263,
                        is_admin: false,
                        pending_id: 'abcd123abc',
                        scopes: ['user.profile.read', 'user.profile.edit'],
                      },
                      {
                        email: 'user2@example.com',
                        expiration_date: 1456424263,
                        is_admin: true,
                        pending_id: 'bcde234bcd',
                        scopes: [],
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    result: Type.Optional(
                      Type.Array(
                        Type.Object({
                          email: Type.Optional(
                            Type.String({
                              description: 'Email address teammate invite will be sent to',
                            }),
                          ),
                          expiration_date: Type.Optional(
                            Type.Integer({
                              description:
                                'timestamp indicates when invite will expire. Expiration is 7 days after invite creation',
                            }),
                          ),
                          is_admin: Type.Optional(
                            Type.Boolean({
                              description:
                                'Set to true to indicate teammate should have the same set of permissions as parent user',
                            }),
                          ),
                          scopes: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'List of permissions to give teammate if they accept',
                            }),
                          ),
                          token: Type.Optional(
                            Type.String({ description: 'Invitation token used to identify user' }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all pending teammates',
      tags: ['Teammates'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teammates/pending/:token',
    describeRoute({
      description: '**This endpoint allows you to delete a pending teammate invite.**',
      operationId: 'DELETE_v3-teammates-pending-token',
      responses: {
        '204': { description: '' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete pending teammate',
      tags: ['Teammates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teammates/pending/:token/resend',
    describeRoute({
      description:
        '**This endpoint allows you to resend a Teammate invitation.**\n\nTeammate invitations will expire after 7 days. Resending an invitation will reset the expiration date.',
      operationId: 'POST_v3-teammates-pending-token-resend',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    email: 'teammate1@example.com',
                    is_admin: false,
                    pending_id: 'abc123abc',
                    scopes: ['user.profile.read', 'user.profile.update'],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    email: Type.Optional(Type.String({ description: "Teammate's email address" })),
                    is_admin: Type.Optional(
                      Type.Boolean({
                        description: 'Set to true if teammate should have admin privileges',
                      }),
                    ),
                    scopes: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'Initial set of permissions to give to teammate if they accept the invite',
                      }),
                    ),
                    token: Type.Optional(Type.String({ description: 'ID to identify invite' })),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: 'pending_key', message: 'invalid pending key' }] },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Resend teammate invite',
      tags: ['Teammates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teammates/:username',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a specific Teammate by username.**\n\nYou can retrieve the username\'s for each of your Teammates using the "Retrieve all Teammates" endpoint.',
      operationId: 'GET_v3-teammates-username',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    address: '123 Acme St',
                    address2: '',
                    city: 'City',
                    company: 'ACME Inc.',
                    country: 'USA',
                    email: 'teammate1@example.com',
                    first_name: 'Jane',
                    is_admin: true,
                    last_name: 'Doe',
                    phone: '123-345-3453',
                    scopes: ['user.profile.read', 'user.profile.update', '...'],
                    state: 'CA',
                    user_type: 'admin',
                    username: 'teammate1',
                    website: 'www.example.com',
                    zip: '12345',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    address: Type.Optional(
                      Type.String({ description: "(optional) Teammate's address" }),
                    ),
                    address2: Type.Optional(
                      Type.String({ description: "(optional) Teammate's address" }),
                    ),
                    city: Type.Optional(Type.String({ description: "(optional) Teammate's city" })),
                    country: Type.Optional(
                      Type.String({ description: "(optional) Teammate's country" }),
                    ),
                    email: Type.Optional(Type.String({ description: "Teammate's email" })),
                    first_name: Type.Optional(
                      Type.String({ description: "Teammate's first name" }),
                    ),
                    is_admin: Type.Optional(
                      Type.Boolean({ description: 'Set to true if teammate has admin privileges' }),
                    ),
                    last_name: Type.Optional(Type.String({ description: "Teammate's last name" })),
                    phone: Type.Optional(
                      Type.String({ description: "(optional) Teammate's phone number" }),
                    ),
                    scopes: Type.Optional(
                      Type.Array(Type.Any(), { description: 'Scopes associated to teammate' }),
                    ),
                    state: Type.Optional(
                      Type.String({ description: "(optional) Teammate's state" }),
                    ),
                    user_type: Type.Optional(
                      Type.Union(
                        [Type.Literal('admin'), Type.Literal('owner'), Type.Literal('teammate')],
                        {
                          description:
                            'Indicate the type of user: account owner, teammate admin user, or normal teammate',
                        },
                      ),
                    ),
                    username: Type.Optional(Type.String({ description: "Teammate's username" })),
                    website: Type.Optional(
                      Type.String({ description: "(optional) Teammate's website" }),
                    ),
                    zip: Type.Optional(Type.String({ description: "(optional) Teammate's zip" })),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve specific teammate',
      tags: ['Teammates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teammates/:username',
    describeRoute({
      description:
        '**This endpoint allows you to delete a teammate.**\n\n**Only the parent user or an admin teammate can delete another teammate.**',
      operationId: 'DELETE_v3-teammates-username',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: 'username', message: 'username not found' }] },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete teammate',
      tags: ['Teammates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/teammates/:username',
    describeRoute({
      description:
        '**This endpoint allows you to update a teammate’s permissions.**\n\nTo turn a teammate into an admin, the request body should contain an `is_admin` set to `true`. Otherwise, set `is_admin` to `false` and pass in all the scopes that a teammate should have.\n\n**Only the parent user or other admin teammates can update another teammate’s permissions.**\n\n**Admin users can only update permissions.**',
      operationId: 'PATCH_v3-teammates-username',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    address: '123 Acme St',
                    address2: '',
                    city: 'City',
                    company: 'ACME Inc.',
                    country: 'USA',
                    email: 'teammate1@example.com',
                    first_name: 'Jane',
                    is_admin: false,
                    last_name: 'Doe',
                    phone: '123-345-3453',
                    scopes: ['user.profile.read', 'user.profile.edit'],
                    state: 'CA',
                    user_type: 'teammate',
                    username: 'teammate1',
                    website: 'www.example.com',
                    zip: '12345',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    address: Type.Optional(
                      Type.String({ description: "(optional) Teammate's address" }),
                    ),
                    address2: Type.Optional(
                      Type.String({ description: "(optional) Teammate's address" }),
                    ),
                    city: Type.Optional(Type.String({ description: "(optional) Teammate's city" })),
                    country: Type.Optional(
                      Type.String({ description: "(optional) Teammate's country" }),
                    ),
                    email: Type.Optional(Type.String({ description: "Teammate's email address" })),
                    first_name: Type.Optional(
                      Type.String({ description: "Teammate's first name" }),
                    ),
                    is_admin: Type.Optional(
                      Type.Boolean({ description: 'Set to true if teammate has admin priveleges' }),
                    ),
                    last_name: Type.Optional(Type.String({ description: "Teammate's last name" })),
                    phone: Type.Optional(
                      Type.String({ description: "(optional) Teammate's phone number" }),
                    ),
                    scopes: Type.Optional(
                      Type.Array(Type.String(), { description: 'Scopes given to teammate' }),
                    ),
                    state: Type.Optional(
                      Type.String({ description: "(optional) Teammate's state" }),
                    ),
                    user_type: Type.Optional(
                      Type.Union(
                        [Type.Literal('admin'), Type.Literal('owner'), Type.Literal('teammate')],
                        {
                          description:
                            'Indicate the type of user: owner user, teammate admin user, or normal teammate',
                        },
                      ),
                    ),
                    username: Type.Optional(Type.String({ description: "Teammate's username" })),
                    website: Type.Optional(
                      Type.String({ description: "(optional) Teammate's website" }),
                    ),
                    zip: Type.Optional(Type.String({ description: "(optional) Teammate's zip" })),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: 'scopes', message: 'one or more of given scopes are invalid' },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: 'username', message: 'username not found' }] },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: "Update teammate's permissions",
      tags: ['Teammates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            is_admin: Type.Boolean({
              description:
                'Set to True if this teammate should be promoted to an admin user. If True, scopes should be an empty array.',
            }),
            scopes: Type.Array(Type.String(), {
              description:
                'Provide list of scopes that should be given to teammate. If specifying list of scopes, is_admin should be set to False.',
            }),
          },
          { examples: [{ is_admin: false, scopes: ['user.profile.read', 'user.profile.edit'] }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
