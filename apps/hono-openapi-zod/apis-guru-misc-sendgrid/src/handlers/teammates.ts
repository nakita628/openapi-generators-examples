import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  result: z
                    .array(
                      z.object({
                        address: z
                          .string()
                          .meta({ description: "(optional) Teammate's address" })
                          .exactOptional(),
                        address2: z
                          .string()
                          .meta({ description: "(optional) Teammate's address" })
                          .exactOptional(),
                        city: z
                          .string()
                          .meta({ description: "(optional) Teammate's city" })
                          .exactOptional(),
                        country: z
                          .string()
                          .meta({ description: "(optional) Teammate's country" })
                          .exactOptional(),
                        email: z.string().meta({ description: "Teammate's email" }).exactOptional(),
                        first_name: z
                          .string()
                          .meta({ description: "Teammate's first name" })
                          .exactOptional(),
                        is_admin: z
                          .boolean()
                          .meta({ description: 'Set to true if teammate has admin privileges' })
                          .exactOptional(),
                        last_name: z
                          .string()
                          .meta({ description: "Teammate's last name" })
                          .exactOptional(),
                        phone: z
                          .string()
                          .meta({ description: "(optional) Teammate's phone number" })
                          .exactOptional(),
                        state: z
                          .string()
                          .meta({ description: "(optional) Teammate's state" })
                          .exactOptional(),
                        user_type: z
                          .enum(['admin', 'owner', 'teammate'])
                          .meta({
                            description:
                              'Indicate the type of user: owner user, teammate admin user, or normal teammate',
                          })
                          .exactOptional(),
                        username: z
                          .string()
                          .meta({ description: "Teammate's username" })
                          .exactOptional(),
                        website: z
                          .string()
                          .meta({ description: "(optional) Teammate's website" })
                          .exactOptional(),
                        zip: z
                          .string()
                          .meta({ description: "(optional) Teammate's zip" })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(500),
          )
          .default(500)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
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
                z.object({
                  email: z
                    .string()
                    .meta({ description: "Teammate's email address" })
                    .exactOptional(),
                  is_admin: z
                    .boolean()
                    .meta({ description: 'Set to true if teammate should have admin privileges' })
                    .exactOptional(),
                  scopes: z
                    .array(z.any())
                    .meta({
                      description:
                        'Initial set of permissions to give to teammate if they accept the invite',
                    })
                    .exactOptional(),
                  token: z
                    .string()
                    .meta({ description: 'Token to identify invite' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  errors: z
                    .array(
                      z.object({
                        field: z.string().exactOptional(),
                        message: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          email: z
            .string()
            .regex(/^.*@.*\..*/)
            .min(5)
            .max(255)
            .meta({ description: "New teammate's email" }),
          is_admin: z
            .boolean()
            .default(false)
            .meta({ description: 'Set to true if teammate should be an admin user' }),
          scopes: z
            .array(z.string())
            .meta({
              description:
                'Set to specify list of scopes that teammate should have. Should be empty if teammate is an admin.',
            }),
        })
        .meta({
          examples: [
            {
              email: 'teammate1@example.com',
              is_admin: false,
              scopes: ['user.profile.read', 'user.profile.update'],
            },
          ],
        }),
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
                z.object({
                  result: z
                    .array(
                      z.object({
                        email: z
                          .string()
                          .meta({ description: 'Email address teammate invite will be sent to' })
                          .exactOptional(),
                        expiration_date: z
                          .int()
                          .meta({
                            description:
                              'timestamp indicates when invite will expire. Expiration is 7 days after invite creation',
                          })
                          .exactOptional(),
                        is_admin: z
                          .boolean()
                          .meta({
                            description:
                              'Set to true to indicate teammate should have the same set of permissions as parent user',
                          })
                          .exactOptional(),
                        scopes: z
                          .array(z.string())
                          .meta({
                            description: 'List of permissions to give teammate if they accept',
                          })
                          .exactOptional(),
                        token: z
                          .string()
                          .meta({ description: 'Invitation token used to identify user' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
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
                z.object({
                  errors: z
                    .array(
                      z.object({
                        field: z.string().exactOptional(),
                        message: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
    validator('param', z.object({ token: z.string() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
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
                z.object({
                  email: z
                    .string()
                    .meta({ description: "Teammate's email address" })
                    .exactOptional(),
                  is_admin: z
                    .boolean()
                    .meta({ description: 'Set to true if teammate should have admin privileges' })
                    .exactOptional(),
                  scopes: z
                    .array(z.string())
                    .meta({
                      description:
                        'Initial set of permissions to give to teammate if they accept the invite',
                    })
                    .exactOptional(),
                  token: z.string().meta({ description: 'ID to identify invite' }).exactOptional(),
                }),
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
                z.object({
                  errors: z
                    .array(
                      z.object({
                        field: z.string().exactOptional(),
                        message: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
    validator('param', z.object({ token: z.string() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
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
                z.object({
                  address: z
                    .string()
                    .meta({ description: "(optional) Teammate's address" })
                    .exactOptional(),
                  address2: z
                    .string()
                    .meta({ description: "(optional) Teammate's address" })
                    .exactOptional(),
                  city: z
                    .string()
                    .meta({ description: "(optional) Teammate's city" })
                    .exactOptional(),
                  country: z
                    .string()
                    .meta({ description: "(optional) Teammate's country" })
                    .exactOptional(),
                  email: z.string().meta({ description: "Teammate's email" }).exactOptional(),
                  first_name: z
                    .string()
                    .meta({ description: "Teammate's first name" })
                    .exactOptional(),
                  is_admin: z
                    .boolean()
                    .meta({ description: 'Set to true if teammate has admin privileges' })
                    .exactOptional(),
                  last_name: z
                    .string()
                    .meta({ description: "Teammate's last name" })
                    .exactOptional(),
                  phone: z
                    .string()
                    .meta({ description: "(optional) Teammate's phone number" })
                    .exactOptional(),
                  scopes: z
                    .array(z.any())
                    .meta({ description: 'Scopes associated to teammate' })
                    .exactOptional(),
                  state: z
                    .string()
                    .meta({ description: "(optional) Teammate's state" })
                    .exactOptional(),
                  user_type: z
                    .enum(['admin', 'owner', 'teammate'])
                    .meta({
                      description:
                        'Indicate the type of user: account owner, teammate admin user, or normal teammate',
                    })
                    .exactOptional(),
                  username: z.string().meta({ description: "Teammate's username" }).exactOptional(),
                  website: z
                    .string()
                    .meta({ description: "(optional) Teammate's website" })
                    .exactOptional(),
                  zip: z
                    .string()
                    .meta({ description: "(optional) Teammate's zip" })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ username: z.string() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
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
                z.object({
                  errors: z
                    .array(
                      z.object({
                        field: z.string().exactOptional(),
                        message: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
                z.object({
                  errors: z
                    .array(
                      z.object({
                        field: z.string().exactOptional(),
                        message: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
    validator('param', z.object({ username: z.string() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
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
                z.object({
                  address: z
                    .string()
                    .meta({ description: "(optional) Teammate's address" })
                    .exactOptional(),
                  address2: z
                    .string()
                    .meta({ description: "(optional) Teammate's address" })
                    .exactOptional(),
                  city: z
                    .string()
                    .meta({ description: "(optional) Teammate's city" })
                    .exactOptional(),
                  country: z
                    .string()
                    .meta({ description: "(optional) Teammate's country" })
                    .exactOptional(),
                  email: z
                    .string()
                    .meta({ description: "Teammate's email address" })
                    .exactOptional(),
                  first_name: z
                    .string()
                    .meta({ description: "Teammate's first name" })
                    .exactOptional(),
                  is_admin: z
                    .boolean()
                    .meta({ description: 'Set to true if teammate has admin priveleges' })
                    .exactOptional(),
                  last_name: z
                    .string()
                    .meta({ description: "Teammate's last name" })
                    .exactOptional(),
                  phone: z
                    .string()
                    .meta({ description: "(optional) Teammate's phone number" })
                    .exactOptional(),
                  scopes: z
                    .array(z.string())
                    .meta({ description: 'Scopes given to teammate' })
                    .exactOptional(),
                  state: z
                    .string()
                    .meta({ description: "(optional) Teammate's state" })
                    .exactOptional(),
                  user_type: z
                    .enum(['admin', 'owner', 'teammate'])
                    .meta({
                      description:
                        'Indicate the type of user: owner user, teammate admin user, or normal teammate',
                    })
                    .exactOptional(),
                  username: z.string().meta({ description: "Teammate's username" }).exactOptional(),
                  website: z
                    .string()
                    .meta({ description: "(optional) Teammate's website" })
                    .exactOptional(),
                  zip: z
                    .string()
                    .meta({ description: "(optional) Teammate's zip" })
                    .exactOptional(),
                }),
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
                z.object({
                  errors: z
                    .array(
                      z.object({
                        field: z.string().exactOptional(),
                        message: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
                z.object({
                  errors: z
                    .array(
                      z.object({
                        field: z.string().exactOptional(),
                        message: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
    validator('param', z.object({ username: z.string() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          is_admin: z
            .boolean()
            .meta({
              description:
                'Set to True if this teammate should be promoted to an admin user. If True, scopes should be an empty array.',
            }),
          scopes: z
            .array(z.string())
            .meta({
              description:
                'Provide list of scopes that should be given to teammate. If specifying list of scopes, is_admin should be set to False.',
            }),
        })
        .meta({
          examples: [{ is_admin: false, scopes: ['user.profile.read', 'user.profile.edit'] }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
