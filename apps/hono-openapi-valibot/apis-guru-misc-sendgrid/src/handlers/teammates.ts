import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    result: v.array(
                      v.partial(
                        v.object({
                          address: v.pipe(
                            v.string(),
                            v.description("(optional) Teammate's address"),
                          ),
                          address2: v.pipe(
                            v.string(),
                            v.description("(optional) Teammate's address"),
                          ),
                          city: v.pipe(v.string(), v.description("(optional) Teammate's city")),
                          country: v.pipe(
                            v.string(),
                            v.description("(optional) Teammate's country"),
                          ),
                          email: v.pipe(v.string(), v.description("Teammate's email")),
                          first_name: v.pipe(v.string(), v.description("Teammate's first name")),
                          is_admin: v.pipe(
                            v.boolean(),
                            v.description('Set to true if teammate has admin privileges'),
                          ),
                          last_name: v.pipe(v.string(), v.description("Teammate's last name")),
                          phone: v.pipe(
                            v.string(),
                            v.description("(optional) Teammate's phone number"),
                          ),
                          state: v.pipe(v.string(), v.description("(optional) Teammate's state")),
                          user_type: v.pipe(
                            v.picklist(['admin', 'owner', 'teammate']),
                            v.description(
                              'Indicate the type of user: owner user, teammate admin user, or normal teammate',
                            ),
                          ),
                          username: v.pipe(v.string(), v.description("Teammate's username")),
                          website: v.pipe(
                            v.string(),
                            v.description("(optional) Teammate's website"),
                          ),
                          zip: v.pipe(v.string(), v.description("(optional) Teammate's zip")),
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
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(500),
            ),
            '500',
          ),
          v.metadata({ default: 500 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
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
                v.partial(
                  v.object({
                    email: v.pipe(v.string(), v.description("Teammate's email address")),
                    is_admin: v.pipe(
                      v.boolean(),
                      v.description('Set to true if teammate should have admin privileges'),
                    ),
                    scopes: v.pipe(
                      v.array(v.any()),
                      v.description(
                        'Initial set of permissions to give to teammate if they accept the invite',
                      ),
                    ),
                    token: v.pipe(v.string(), v.description('Token to identify invite')),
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
                v.partial(
                  v.object({
                    errors: v.array(
                      v.partial(v.object({ field: v.string(), message: v.string() })),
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
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          email: v.pipe(
            v.pipe(v.string(), v.regex(/^.*@.*\..*/), v.minCodePoints(5), v.maxCodePoints(255)),
            v.description("New teammate's email"),
          ),
          is_admin: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Set to true if teammate should be an admin user'),
          ),
          scopes: v.pipe(
            v.array(v.string()),
            v.description(
              'Set to specify list of scopes that teammate should have. Should be empty if teammate is an admin.',
            ),
          ),
        }),
        v.metadata({
          examples: [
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
                v.partial(
                  v.object({
                    result: v.array(
                      v.partial(
                        v.object({
                          email: v.pipe(
                            v.string(),
                            v.description('Email address teammate invite will be sent to'),
                          ),
                          expiration_date: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'timestamp indicates when invite will expire. Expiration is 7 days after invite creation',
                            ),
                          ),
                          is_admin: v.pipe(
                            v.boolean(),
                            v.description(
                              'Set to true to indicate teammate should have the same set of permissions as parent user',
                            ),
                          ),
                          scopes: v.pipe(
                            v.array(v.string()),
                            v.description('List of permissions to give teammate if they accept'),
                          ),
                          token: v.pipe(
                            v.string(),
                            v.description('Invitation token used to identify user'),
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
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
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
                v.partial(
                  v.object({
                    errors: v.array(
                      v.partial(v.object({ field: v.string(), message: v.string() })),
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
    validator('param', v.object({ token: v.string() })),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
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
                v.partial(
                  v.object({
                    email: v.pipe(v.string(), v.description("Teammate's email address")),
                    is_admin: v.pipe(
                      v.boolean(),
                      v.description('Set to true if teammate should have admin privileges'),
                    ),
                    scopes: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Initial set of permissions to give to teammate if they accept the invite',
                      ),
                    ),
                    token: v.pipe(v.string(), v.description('ID to identify invite')),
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
                v.partial(
                  v.object({
                    errors: v.array(
                      v.partial(v.object({ field: v.string(), message: v.string() })),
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
    validator('param', v.object({ token: v.string() })),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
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
                v.partial(
                  v.object({
                    address: v.pipe(v.string(), v.description("(optional) Teammate's address")),
                    address2: v.pipe(v.string(), v.description("(optional) Teammate's address")),
                    city: v.pipe(v.string(), v.description("(optional) Teammate's city")),
                    country: v.pipe(v.string(), v.description("(optional) Teammate's country")),
                    email: v.pipe(v.string(), v.description("Teammate's email")),
                    first_name: v.pipe(v.string(), v.description("Teammate's first name")),
                    is_admin: v.pipe(
                      v.boolean(),
                      v.description('Set to true if teammate has admin privileges'),
                    ),
                    last_name: v.pipe(v.string(), v.description("Teammate's last name")),
                    phone: v.pipe(v.string(), v.description("(optional) Teammate's phone number")),
                    scopes: v.pipe(
                      v.array(v.any()),
                      v.description('Scopes associated to teammate'),
                    ),
                    state: v.pipe(v.string(), v.description("(optional) Teammate's state")),
                    user_type: v.pipe(
                      v.picklist(['admin', 'owner', 'teammate']),
                      v.description(
                        'Indicate the type of user: account owner, teammate admin user, or normal teammate',
                      ),
                    ),
                    username: v.pipe(v.string(), v.description("Teammate's username")),
                    website: v.pipe(v.string(), v.description("(optional) Teammate's website")),
                    zip: v.pipe(v.string(), v.description("(optional) Teammate's zip")),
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
    validator('param', v.object({ username: v.string() })),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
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
                v.partial(
                  v.object({
                    errors: v.array(
                      v.partial(v.object({ field: v.string(), message: v.string() })),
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
                v.partial(
                  v.object({
                    errors: v.array(
                      v.partial(v.object({ field: v.string(), message: v.string() })),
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
    validator('param', v.object({ username: v.string() })),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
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
                v.partial(
                  v.object({
                    address: v.pipe(v.string(), v.description("(optional) Teammate's address")),
                    address2: v.pipe(v.string(), v.description("(optional) Teammate's address")),
                    city: v.pipe(v.string(), v.description("(optional) Teammate's city")),
                    country: v.pipe(v.string(), v.description("(optional) Teammate's country")),
                    email: v.pipe(v.string(), v.description("Teammate's email address")),
                    first_name: v.pipe(v.string(), v.description("Teammate's first name")),
                    is_admin: v.pipe(
                      v.boolean(),
                      v.description('Set to true if teammate has admin priveleges'),
                    ),
                    last_name: v.pipe(v.string(), v.description("Teammate's last name")),
                    phone: v.pipe(v.string(), v.description("(optional) Teammate's phone number")),
                    scopes: v.pipe(v.array(v.string()), v.description('Scopes given to teammate')),
                    state: v.pipe(v.string(), v.description("(optional) Teammate's state")),
                    user_type: v.pipe(
                      v.picklist(['admin', 'owner', 'teammate']),
                      v.description(
                        'Indicate the type of user: owner user, teammate admin user, or normal teammate',
                      ),
                    ),
                    username: v.pipe(v.string(), v.description("Teammate's username")),
                    website: v.pipe(v.string(), v.description("(optional) Teammate's website")),
                    zip: v.pipe(v.string(), v.description("(optional) Teammate's zip")),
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
                v.partial(
                  v.object({
                    errors: v.array(
                      v.partial(v.object({ field: v.string(), message: v.string() })),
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
                v.partial(
                  v.object({
                    errors: v.array(
                      v.partial(v.object({ field: v.string(), message: v.string() })),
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
    validator('param', v.object({ username: v.string() })),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          is_admin: v.pipe(
            v.boolean(),
            v.description(
              'Set to True if this teammate should be promoted to an admin user. If True, scopes should be an empty array.',
            ),
          ),
          scopes: v.pipe(
            v.array(v.string()),
            v.description(
              'Provide list of scopes that should be given to teammate. If specifying list of scopes, is_admin should be set to False.',
            ),
          ),
        }),
        v.metadata({
          examples: [{ is_admin: false, scopes: ['user.profile.read', 'user.profile.edit'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
