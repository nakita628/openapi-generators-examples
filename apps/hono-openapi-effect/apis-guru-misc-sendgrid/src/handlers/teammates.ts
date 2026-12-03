import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          address: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "(optional) Teammate's address",
                            }),
                          ),
                          address2: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "(optional) Teammate's address",
                            }),
                          ),
                          city: Schema.optionalKey(
                            Schema.String.annotate({ description: "(optional) Teammate's city" }),
                          ),
                          country: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "(optional) Teammate's country",
                            }),
                          ),
                          email: Schema.optionalKey(
                            Schema.String.annotate({ description: "Teammate's email" }),
                          ),
                          first_name: Schema.optionalKey(
                            Schema.String.annotate({ description: "Teammate's first name" }),
                          ),
                          is_admin: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Set to true if teammate has admin privileges',
                            }),
                          ),
                          last_name: Schema.optionalKey(
                            Schema.String.annotate({ description: "Teammate's last name" }),
                          ),
                          phone: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "(optional) Teammate's phone number",
                            }),
                          ),
                          state: Schema.optionalKey(
                            Schema.String.annotate({ description: "(optional) Teammate's state" }),
                          ),
                          user_type: Schema.optionalKey(
                            Schema.Literals(['admin', 'owner', 'teammate']).annotate({
                              description:
                                'Indicate the type of user: owner user, teammate admin user, or normal teammate',
                            }),
                          ),
                          username: Schema.optionalKey(
                            Schema.String.annotate({ description: "Teammate's username" }),
                          ),
                          website: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "(optional) Teammate's website",
                            }),
                          ),
                          zip: Schema.optionalKey(
                            Schema.String.annotate({ description: "(optional) Teammate's zip" }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.annotate({ description: "Teammate's email address" }),
                    ),
                    is_admin: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Set to true if teammate should have admin privileges',
                      }),
                    ),
                    scopes: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description:
                          'Initial set of permissions to give to teammate if they accept the invite',
                      }),
                    ),
                    token: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Token to identify invite' }),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field: Schema.optionalKey(Schema.String),
                          message: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^.*@.*\..*/),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: "New teammate's email" }),
          is_admin: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { description: 'Set to true if teammate should be an admin user' },
          ),
          scopes: Schema.Array(Schema.String).annotate({
            description:
              'Set to specify list of scopes that teammate should have. Should be empty if teammate is an admin.',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              email: 'teammate1@example.com',
              is_admin: false,
              scopes: ['user.profile.read', 'user.profile.update'],
            },
          ],
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          email: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Email address teammate invite will be sent to',
                            }),
                          ),
                          expiration_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'timestamp indicates when invite will expire. Expiration is 7 days after invite creation',
                            }),
                          ),
                          is_admin: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Set to true to indicate teammate should have the same set of permissions as parent user',
                            }),
                          ),
                          scopes: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description: 'List of permissions to give teammate if they accept',
                            }),
                          ),
                          token: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Invitation token used to identify user',
                            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field: Schema.optionalKey(Schema.String),
                          message: Schema.optionalKey(Schema.String),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.annotate({ description: "Teammate's email address" }),
                    ),
                    is_admin: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Set to true if teammate should have admin privileges',
                      }),
                    ),
                    scopes: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Initial set of permissions to give to teammate if they accept the invite',
                      }),
                    ),
                    token: Schema.optionalKey(
                      Schema.String.annotate({ description: 'ID to identify invite' }),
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
                  value: { errors: [{ field: 'pending_key', message: 'invalid pending key' }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field: Schema.optionalKey(Schema.String),
                          message: Schema.optionalKey(Schema.String),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    address: Schema.optionalKey(
                      Schema.String.annotate({ description: "(optional) Teammate's address" }),
                    ),
                    address2: Schema.optionalKey(
                      Schema.String.annotate({ description: "(optional) Teammate's address" }),
                    ),
                    city: Schema.optionalKey(
                      Schema.String.annotate({ description: "(optional) Teammate's city" }),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.annotate({ description: "(optional) Teammate's country" }),
                    ),
                    email: Schema.optionalKey(
                      Schema.String.annotate({ description: "Teammate's email" }),
                    ),
                    first_name: Schema.optionalKey(
                      Schema.String.annotate({ description: "Teammate's first name" }),
                    ),
                    is_admin: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Set to true if teammate has admin privileges',
                      }),
                    ),
                    last_name: Schema.optionalKey(
                      Schema.String.annotate({ description: "Teammate's last name" }),
                    ),
                    phone: Schema.optionalKey(
                      Schema.String.annotate({ description: "(optional) Teammate's phone number" }),
                    ),
                    scopes: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description: 'Scopes associated to teammate',
                      }),
                    ),
                    state: Schema.optionalKey(
                      Schema.String.annotate({ description: "(optional) Teammate's state" }),
                    ),
                    user_type: Schema.optionalKey(
                      Schema.Literals(['admin', 'owner', 'teammate']).annotate({
                        description:
                          'Indicate the type of user: account owner, teammate admin user, or normal teammate',
                      }),
                    ),
                    username: Schema.optionalKey(
                      Schema.String.annotate({ description: "Teammate's username" }),
                    ),
                    website: Schema.optionalKey(
                      Schema.String.annotate({ description: "(optional) Teammate's website" }),
                    ),
                    zip: Schema.optionalKey(
                      Schema.String.annotate({ description: "(optional) Teammate's zip" }),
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
      summary: 'Retrieve specific teammate',
      tags: ['Teammates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field: Schema.optionalKey(Schema.String),
                          message: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field: Schema.optionalKey(Schema.String),
                          message: Schema.optionalKey(Schema.String),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    address: Schema.optionalKey(
                      Schema.String.annotate({ description: "(optional) Teammate's address" }),
                    ),
                    address2: Schema.optionalKey(
                      Schema.String.annotate({ description: "(optional) Teammate's address" }),
                    ),
                    city: Schema.optionalKey(
                      Schema.String.annotate({ description: "(optional) Teammate's city" }),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.annotate({ description: "(optional) Teammate's country" }),
                    ),
                    email: Schema.optionalKey(
                      Schema.String.annotate({ description: "Teammate's email address" }),
                    ),
                    first_name: Schema.optionalKey(
                      Schema.String.annotate({ description: "Teammate's first name" }),
                    ),
                    is_admin: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Set to true if teammate has admin priveleges',
                      }),
                    ),
                    last_name: Schema.optionalKey(
                      Schema.String.annotate({ description: "Teammate's last name" }),
                    ),
                    phone: Schema.optionalKey(
                      Schema.String.annotate({ description: "(optional) Teammate's phone number" }),
                    ),
                    scopes: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Scopes given to teammate',
                      }),
                    ),
                    state: Schema.optionalKey(
                      Schema.String.annotate({ description: "(optional) Teammate's state" }),
                    ),
                    user_type: Schema.optionalKey(
                      Schema.Literals(['admin', 'owner', 'teammate']).annotate({
                        description:
                          'Indicate the type of user: owner user, teammate admin user, or normal teammate',
                      }),
                    ),
                    username: Schema.optionalKey(
                      Schema.String.annotate({ description: "Teammate's username" }),
                    ),
                    website: Schema.optionalKey(
                      Schema.String.annotate({ description: "(optional) Teammate's website" }),
                    ),
                    zip: Schema.optionalKey(
                      Schema.String.annotate({ description: "(optional) Teammate's zip" }),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field: Schema.optionalKey(Schema.String),
                          message: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field: Schema.optionalKey(Schema.String),
                          message: Schema.optionalKey(Schema.String),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_admin: Schema.Boolean.annotate({
            description:
              'Set to True if this teammate should be promoted to an admin user. If True, scopes should be an empty array.',
          }),
          scopes: Schema.Array(Schema.String).annotate({
            description:
              'Provide list of scopes that should be given to teammate. If specifying list of scopes, is_admin should be set to False.',
          }),
        }).annotate({
          jsonSchemaExamples: [
            { is_admin: false, scopes: ['user.profile.read', 'user.profile.edit'] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
