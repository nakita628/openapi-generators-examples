import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TrueSuccessResponse,
  AuthorizationErrorResponse,
  PermissionErrorResponse,
  StartendErrorResponse,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/livechat/users/:type',
    describeRoute({
      summary: 'Get List of Agents or Managers',
      description:
        '* If the `type` is `manager`, permission required: `view-livechat-manager`.\n* If the `type` is `agent`, permission required: at least one of `transfer-livechat-guest` or `edit-omnichannel-contact`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added support to pagination       |\n|0.42.0            | Added       |',
      operationId: 'get-api-v1-livechat-users-type',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    users: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          username: Schema.optionalKey(Schema.String),
                          status: Schema.optionalKey(Schema.String),
                          statusLivechat: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          emails: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                address: Schema.optionalKey(Schema.String),
                                verified: Schema.optionalKey(Schema.Boolean),
                              }),
                            ),
                          ),
                          livechat: Schema.optionalKey(Schema.String),
                          departments: Schema.optionalKey(Schema.Array(Schema.String)),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    users: [
                      {
                        _id: 'XLzGrYF9L2miSpPHP',
                        username: 'dialog.bot',
                        status: 'offline',
                        statusLivechat: 'not-available',
                        name: 'Dialog Bot',
                        emails: [{ address: 'dialog.bot@test.com', verified: true }],
                        livechat: null,
                        departments: [],
                      },
                      {
                        _id: 'rbAXPnMktTFbNpwtJ',
                        username: 'john.doe',
                        status: 'offline',
                        statusLivechat: 'available',
                        name: 'John Doe',
                        emails: [{ address: 'john.doe@gmail.com', verified: true }],
                        livechat: { maxNumberSimultaneousChat: '' },
                        departments: ['64181a0728384134ed600dcc'],
                      },
                      {
                        _id: 'hFDuCPam7sWziWFYa',
                        username: 'hookdeck.write',
                        status: 'offline',
                        statusLivechat: 'not-available',
                        name: 'Hookdeck Write',
                        emails: [{ address: 'hookdeckwrite@gmail.com', verified: true }],
                        livechat: null,
                        departments: [],
                      },
                      {
                        _id: 'stjxrXYBWy3EcDugH',
                        username: 'rocket.agent',
                        status: 'offline',
                        statusLivechat: 'not-available',
                        name: 'Rocket Agent',
                        emails: [{ address: 'rocket.agent@rocket.chat', verified: false }],
                        livechat: { maxNumberSimultaneousChat: '' },
                        departments: ['64181a0728384134ed600dcc'],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
          onlyAvailable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          showIdleAgents: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          excludeId: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/users/:type',
    describeRoute({
      summary: 'Register New Agent or Manager',
      description:
        "Register a new <a href='https://docs.rocket.chat/use-rocket.chat/omnichannel/agents' target='_blank'>agent</a> or <a href='https://docs.rocket.chat/use-rocket.chat/omnichannel/managers' target='_blank'>manager</a>.\nPermission required:\n* If the `type` is `agent`: `manage-livechat-agents`.\n* If the `type` is `manager`: `manage-livechat-managers`.\n\nRequests without the required permission return a `403` response.\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|8.9.0         | Required `manage-livechat-agents` for agents and `manage-livechat-managers` for managers. |\n|0.42.0        | Added       |",
      operationId: 'post-api-v1-livechat-users-:type',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    user: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        username: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    user: { _id: 'SQafHvoFPuB57NmBD', username: 'john.doe' },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'username' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: { 'Example 1': { value: { success: false, error: 'forbidden' } } },
            },
          },
        },
      },
      tags: ['Omnichannel Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({
            description: 'The user name that you want to register.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/users/:type/:_id',
    describeRoute({
      summary: 'Get Agent or Manager Information',
      description:
        'Get information about a particular agent or a manager.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added       |',
      operationId: 'get-api-v1-livechat-users-type-_id',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    user: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        username: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        status: Schema.optionalKey(Schema.String),
                        statusLivechat: Schema.optionalKey(Schema.String),
                        emails: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              address: Schema.optionalKey(Schema.String),
                              verified: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        livechat: Schema.optionalKey(
                          Schema.Struct({
                            maxNumberSimultaneousChat: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    user: {
                      _id: 'SQafHvoFPuB57NmBD',
                      username: 'john.doe',
                      name: 'John Doe',
                      status: 'offline',
                      statusLivechat: 'available',
                      emails: [{ address: 'john.doe@test.com', verified: 'true' }],
                      livechat: { maxNumberSimultaneousChat: '' },
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, _id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/users/:type/:_id',
    describeRoute({
      summary: 'Remove Agent or Manager',
      description:
        'Remove a user as an agent or a manager.\nPermission required:\n* If the `type` is `agent`: `manage-livechat-agents`.\n* If the `type` is `manager`: `manage-livechat-managers`.\n\nRequests without the required permission return a `403` response.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.9.0             | Required `manage-livechat-agents` for agents and `manage-livechat-managers` for managers. |\n|0.42.0            | Added       |',
      operationId: 'delete-api-v1-livechat-users-type-_id',
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: { 'Example 1': { value: { success: false, error: 'forbidden' } } },
            },
          },
        },
      },
      tags: ['Omnichannel Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, _id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/agent.info/:rid/:token',
    describeRoute({
      summary: 'Get Agent Information',
      description:
        'Get the Livechat agent data according to the path variables. To get the `rid` and `token` values, call the <a href="https://developer.rocket.chat/apidocs/get-rooms" target="_blank">Get Rooms</a> endpoint to retrieve the details of all rooms.',
      operationId: 'get-api-v1-livechat-agent',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    agent: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        emails: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              address: Schema.optionalKey(Schema.String),
                              verified: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                        ),
                        status: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        username: Schema.optionalKey(Schema.String),
                        livechat: Schema.optionalKey(
                          Schema.Struct({
                            maxNumberSimultaneousChat: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    agent: {
                      _id: 'XycfA5CetCPuEjqxw',
                      emails: [{ address: 'agent@rocket.chat', verified: true }],
                      status: 'online',
                      name: 'testAgent',
                      username: 'test.agent',
                      livechat: { maxNumberSimultaneousChat: '5' },
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
      },
      tags: ['Omnichannel Agents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/agent.next/:token',
    describeRoute({
      summary: 'Get Next Agent Information',
      description:
        'Get information about the next available agent for an incoming conversation. This endpoint returns the available agents who have not been assigned to any chat yet. To get the `token` value, call the <a href="https://developer.rocket.chat/apidocs/get-rooms" target="_blank">Get Rooms</a> endpoint to retrieve the details of all rooms.',
      operationId: 'get-api-v1-livechat-agent.next',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    agent: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        emails: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              address: Schema.optionalKey(Schema.String),
                              verified: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                        ),
                        name: Schema.optionalKey(Schema.String),
                        username: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    agent: {
                      _id: '7Gm3PoFCJWTCJ68XR',
                      emails: [{ address: 'agent@rocket.chat', verified: true }],
                      name: 'Livechat Agent',
                      username: 'livechat.agent',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
      },
      tags: ['Omnichannel Agents'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/agents.saveInfo',
    describeRoute({
      summary: 'Update Agent Info',
      tags: ['Omnichannel Agents'],
      responses: { '200': TrueSuccessResponse, '401': AuthorizationErrorResponse },
      operationId: 'post-api-v1-livechat-agents.saveInfo',
      description:
        "Update an Omnichannel agent's information. Permission required: `manage-livechat-agents`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.11.0            | Added       |",
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentId: Schema.String.annotate({ description: "Enter the agent's ID." }),
          agentData: Schema.Struct({}).annotate({
            description: 'Enter the agent data that you want to update.',
          }),
          agentDepartments: Schema.Array(Schema.String).annotate({
            description:
              "Enter the agent's departments. You can leave it as an empty string if you don't want to add any departments.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/agent.status',
    describeRoute({
      summary: 'Update Agent Status',
      tags: ['Omnichannel Agents'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: { 'Example 1': { value: { status: 'not-available', success: true } } },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-livechat-agent.status',
      description:
        "Update the agent's livechat status. If the agent is available, using this endpoint will set the status as unavailable, and vice versa. Permission required: `view-l-room`. \nIf you want to update the status of another agent, you need the `manage-livechat-agents` permission. If you have configured business hours, the agent status cannot be updated outside of business hours.",
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Enter this parameter if you want to update the livechat status of another agent. If this parameter is not provided, the agent that is calling the endpoint will be updated.',
              jsonSchemaExamples: ['J6Q87AnWP5aNc9xhx'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contact',
    describeRoute({
      summary: 'Get Omnichannel Contact',
      description:
        "> **Note:** This endpoint will be replaced. Refer to the [new API documentation](https://developer.rocket.chat/apidocs/get-omnichannel-contact) for updated usage and features.\n\nGet an Omnichannel contact by ID.\nPermission required: `view-l-room`.\n\nThe response does not include the contact's visitor `token`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown query parameters return `400`. Validation error messages changed. |\n| 8.9.0   | Removed the visitor `token` from the response. |",
      operationId: 'get-api-v1-omnichannel-contact',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contact: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          username: Schema.optionalKey(Schema.String),
                          status: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          department: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          visitorEmails: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({ address: Schema.optionalKey(Schema.String) }),
                            ),
                          ),
                          phone: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({ phoneNumber: Schema.optionalKey(Schema.String) }),
                            ),
                          ),
                          livechatData: Schema.optionalKey(Schema.Struct({})),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    contact: {
                      _id: '62fbed6d337291dc9a68ff89',
                      username: 'guest-16',
                      status: 'online',
                      ts: '2022-08-16T19:18:05.380Z',
                      _updatedAt: '2022-08-23T17:58:37.254Z',
                      name: 'Kev',
                      visitorEmails: [{ address: 'email@rocket.chat' }],
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'contactId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: 'must NOT have additional properties [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Contacts'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ contactId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contact',
    describeRoute({
      summary: 'Register or Update Omnichannel Contact',
      description:
        '> **Note:** This endpoint will be replaced. Refer to the new API documentation for [registering](https://developer.rocket.chat/apidocs/register-omnichannel-contacts) and [updating](https://developer.rocket.chat/apidocs/update-omnichannel-contact) contact for updated usage and features.\n\nRegister a guest user as a new omnichannel contact.\nPermission required: `view-l-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown top-level body fields return `400`. Validation error messages changed. |',
      operationId: 'post-api-v1-omnichannel-contact',
      responses: {
        '200': {
          description: 'OK\nTo update a contact, use the contact token created in the response.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contact: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': { value: { contact: '7ipCD6NDtkkRDCiNM', success: true } },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: 'must NOT have additional properties [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Contacts'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({
            description:
              'The contact token. Enter a random unique string as the value. Use this same token to update the contact.',
          }),
          name: Schema.String.annotate({ description: 'The contact name.' }),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'The contact email.' })),
          phone: Schema.optionalKey(
            Schema.String.annotate({ description: 'The contact phone number.' }),
          ),
          contactManager: Schema.optionalKey(
            Schema.Struct({ username: Schema.optionalKey(Schema.String) }).annotate({
              description: "The contact manager's user name.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contact.search',
    describeRoute({
      summary: 'Search Contacts',
      description:
        "> **Note:** This endpoint will be replaced. Refer to the [new API documentation](https://developer.rocket.chat/apidocs/search-omnichannel-contacts) for updated usage and features.\n\nFind contacts by name, email, phone number, or any custom field values stored in the database.\nPermission required: `view-l-room`.\n* Encode values having characters like @,+, /and * to avoid breaking the endpoint.\n* To find contacts using custom fields, use the custom query parameter. The custom query parameter must be encoded by <a href=\"https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams\" target=\"_blank\">URLSearchParams</a>.\nFor example, to search contacts with premium subscription, the request is as follows:\n```\ncurl --location --globoff 'http://localhost:3000/api/v1/omnichannel/contact.search?custom={%20%22Subscription%22%3A%20%22premium%22%20}' \\\n--header 'X-Auth-Token: b5BKhblglC5OU0AfB_Tl9dKmOb0zXUvWK-nhNT_aE8V' \\\n--header 'X-User-Id: CkCPNcvsvCDfmWLqC'\n```\n\nThe response does not include the contact's visitor `token`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown query parameters return `400`. Validation error messages changed. |\n| 8.9.0   | Removed the visitor `token` from the response. |",
      operationId: 'get-api-v1-contact.search',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contact: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        username: Schema.optionalKey(Schema.String),
                        status: Schema.optionalKey(Schema.String),
                        ts: Schema.optionalKey(Schema.String),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        department: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        visitorEmails: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ address: Schema.optionalKey(Schema.String) }),
                          ),
                        ),
                        lastChat: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            ts: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        livechatData: Schema.optionalKey(
                          Schema.Struct({ hobby: Schema.optionalKey(Schema.String) }),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    contact: {
                      _id: '62fbed6d337291dc9a68ff89',
                      username: 'guest-16',
                      status: 'online',
                      ts: '2022-08-16T19:18:05.380Z',
                      _updatedAt: '2022-08-23T17:58:37.254Z',
                      department: 'MgzoccgEFHZ856i97',
                      name: 'Kev',
                      visitorEmails: [{ address: 'email@rocket.chat' }],
                      lastChat: { _id: 'CT5bru2WjJ2EsmGbH', ts: '2022-08-16T19:24:35.916Z' },
                      livechatData: { hobby: 'gaming' },
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: 'must NOT have additional properties [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Contacts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
          phone: Schema.optionalKey(Schema.String),
          custom: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts',
    describeRoute({
      summary: 'Register Omnichannel Contacts',
      tags: ['Omnichannel Contacts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contactId: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': { value: { contactId: '674eeb4343725ce31dd9bdae', success: true } },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'emails' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: { success: false, error: 'error-contact-manager-not-found' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      operationId: 'post-api-v1-omnichannel-contacts',
      description:
        'Register a new omnichannel contact.\nPermission required: `create-livechat-contact`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.1.0             | Added       |',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: "The contact's name." }),
          phones: Schema.Array(Schema.String).annotate({
            description: "An array of the contact's phone number(s).",
          }),
          emails: Schema.Array(Schema.String).annotate({
            description: "An array of the contact's email address(es).",
          }),
          customFields: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The custom fields.' }),
          ),
          contactManager: Schema.optionalKey(
            Schema.String.annotate({ description: "The contact manager's ID." }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.update',
    describeRoute({
      summary: 'Update Omnichannel Contact',
      tags: ['Omnichannel Contacts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contact: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        createdAt: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        emails: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ address: Schema.optionalKey(Schema.String) }),
                          ),
                        ),
                        phones: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ phoneNumber: Schema.optionalKey(Schema.String) }),
                          ),
                        ),
                        channels: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(Schema.String),
                              visitor: Schema.optionalKey(
                                Schema.Struct({
                                  visitorId: Schema.optionalKey(Schema.String),
                                  source: Schema.optionalKey(
                                    Schema.Struct({ type: Schema.optionalKey(Schema.String) }),
                                  ),
                                }),
                              ),
                              blocked: Schema.optionalKey(Schema.Boolean),
                              verified: Schema.optionalKey(Schema.Boolean),
                              details: Schema.optionalKey(
                                Schema.Struct({
                                  type: Schema.optionalKey(Schema.String),
                                  destination: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              lastChat: Schema.optionalKey(
                                Schema.Struct({
                                  _id: Schema.optionalKey(Schema.String),
                                  ts: Schema.optionalKey(Schema.String),
                                }),
                              ),
                            }),
                          ),
                        ),
                        customFields: Schema.optionalKey(Schema.Struct({})),
                        unknown: Schema.optionalKey(Schema.Boolean),
                        preRegistration: Schema.optionalKey(Schema.Boolean),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        conflictingFields: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        lastChat: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            ts: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        contactManager: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    contact: {
                      _id: '67487f45e98719b7908d0f29',
                      createdAt: '2024-11-28T14:33:41.487Z',
                      name: 'John',
                      emails: [{ address: 'email@example.com' }],
                      phones: [{ phoneNumber: '+123383883838' }],
                      channels: [
                        {
                          name: 'widget',
                          visitor: {
                            visitorId: '67499b2243725ce31dd57fc7',
                            source: { type: 'widget' },
                          },
                          blocked: false,
                          verified: false,
                          details: { type: 'widget', destination: 'example.com' },
                          lastChat: { _id: 'bC5x3zmBdgtmA4m3W', ts: '2024-11-29T10:44:55.016Z' },
                        },
                      ],
                      customFields: {},
                      unknown: false,
                      preRegistration: false,
                      _updatedAt: '2024-11-29T13:31:43.595Z',
                      conflictingFields: [],
                      lastChat: { _id: 'bC5x3zmBdgtmA4m3W', ts: '2024-11-29T10:44:55.016Z' },
                      contactManager: '9sLvmAcQk4EAGdi6e',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'emails' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: { success: false, error: 'error-contact-manager-not-found' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      operationId: 'post-api-v1-omnichannel-contacts.update',
      description:
        'Update omnichannel contact. Permission required: `update-livechat-contact`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.1.0             | Added       |',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.conflicts',
    describeRoute({
      summary: 'Resolve Contact Conflicts',
      tags: ['Omnichannel Contacts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        createdAt: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        channels: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(Schema.String),
                              visitor: Schema.optionalKey(
                                Schema.Struct({
                                  visitorId: Schema.optionalKey(Schema.String),
                                  source: Schema.optionalKey(
                                    Schema.Struct({ type: Schema.optionalKey(Schema.String) }),
                                  ),
                                }),
                              ),
                              blocked: Schema.optionalKey(Schema.Boolean),
                              verified: Schema.optionalKey(Schema.Boolean),
                              details: Schema.optionalKey(
                                Schema.Struct({
                                  type: Schema.optionalKey(Schema.String),
                                  destination: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              lastChat: Schema.optionalKey(
                                Schema.Struct({
                                  _id: Schema.optionalKey(Schema.String),
                                  ts: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              field: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(Schema.String),
                              verifiedAt: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        customFields: Schema.optionalKey(
                          Schema.Struct({
                            field1: Schema.optionalKey(Schema.String),
                            field2: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        unknown: Schema.optionalKey(Schema.Boolean),
                        preRegistration: Schema.optionalKey(Schema.Boolean),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        lastChat: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            ts: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        activity: Schema.optionalKey(Schema.Array(Schema.String)),
                        emails: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ address: Schema.optionalKey(Schema.String) }),
                          ),
                        ),
                        phones: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        conflictingFields: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    result: {
                      _id: '68341efdd387e3d7509267fb',
                      createdAt: '2025-05-26T07:57:49.616Z',
                      name: 'Jane Doe',
                      channels: [
                        {
                          name: 'widget',
                          visitor: {
                            visitorId: '68341ef9d387e3d7509267fa',
                            source: { type: 'widget' },
                          },
                          blocked: false,
                          verified: true,
                          details: { type: 'widget', destination: 'writing-demo.dev.rocket.chat' },
                          lastChat: { _id: 'cz5uyBRyKPfoWHBat', ts: '2025-05-26T07:57:49.661Z' },
                          field: 'email',
                          value: 'jane.doe@email.com',
                          verifiedAt: '2025-05-26T07:58:26.895Z',
                        },
                      ],
                      customFields: { field1: 'field1', field2: 'field2' },
                      unknown: false,
                      preRegistration: false,
                      _updatedAt: '2025-05-26T11:35:31.241Z',
                      lastChat: { _id: 'cz5uyBRyKPfoWHBat', ts: '2025-05-26T07:57:49.661Z' },
                      activity: ['2025-05'],
                      emails: [{ address: 'jane.doe@email.com' }],
                      phones: [],
                      conflictingFields: [],
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'contactId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': { value: { success: false, error: 'error-contact-has-no-conflicts' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      operationId: 'post-api-v1-omnichannel-contacts.conflicts',
      description:
        "Use this endpoint to resolve conflicts in a contact's details.\n\nThis endpoint works only when a contact has conflicts.\nConflicts can occur when a verified contact uses another channel to communicate with you. \nFor example, a contact's details (phone number, email address, custom fields) were saved when they \naccessed the Livechat widget.\nNext time, they use WhatsApp and they provide different details.\nBy default, the values are overwritten. \nIf you choose to flag conflicts, the conflicting detail will be displayed and you can decide the values to keep.\nYou can flag conflicts in custom fields using the [custom fields endpoints](https://developer.rocket.chat/apidocs/send-custom-field-value) or the [Set Custom Field method](https://developer.rocket.chat/apidocs/livechatwidget-api)\nfrom the livechat widget API.\n\nPermission required: `update-livechat-contact`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|7.7.0             | Added       |",
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactId: Schema.String.annotate({ description: "The contact's ID." }),
          name: Schema.optionalKey(Schema.String.annotate({ description: "The contact's name." })),
          customFields: Schema.optionalKey(
            Schema.Struct({
              field1: Schema.optionalKey(Schema.String),
              field2: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'You can enter custom fields if you have created any.' }),
          ),
          contactManager: Schema.optionalKey(
            Schema.String.annotate({ description: "The contact's assigned agent or manager." }),
          ),
          wipeConflicts: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'To overwrite the old data with the new details, enter `true`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.get',
    describeRoute({
      summary: 'Get Omnichannel Contact',
      tags: ['Omnichannel Contacts'],
      description:
        'Retrieve a single omnichannel contact by its unique `contactId`.\n\nRequired permission: `view-livechat-contact`.\n',
      operationId: 'get-api-v1-omnichannel-contacts.get',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contact: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        createdAt: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        channels: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(Schema.String),
                              visitor: Schema.optionalKey(
                                Schema.Struct({
                                  visitorId: Schema.optionalKey(Schema.String),
                                  source: Schema.optionalKey(
                                    Schema.Struct({ type: Schema.optionalKey(Schema.String) }),
                                  ),
                                }),
                              ),
                              blocked: Schema.optionalKey(Schema.Boolean),
                              verified: Schema.optionalKey(Schema.Boolean),
                              details: Schema.optionalKey(
                                Schema.Struct({
                                  type: Schema.optionalKey(Schema.String),
                                  destination: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              lastChat: Schema.optionalKey(
                                Schema.Struct({
                                  _id: Schema.optionalKey(Schema.String),
                                  ts: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              field: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(Schema.String),
                              verifiedAt: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        customFields: Schema.optionalKey(
                          Schema.Struct({
                            'social-number': Schema.optionalKey(Schema.String),
                            address: Schema.optionalKey(Schema.String),
                            'zip-code': Schema.optionalKey(Schema.String),
                          }),
                        ),
                        unknown: Schema.optionalKey(Schema.Boolean),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        lastChat: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            ts: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        conflictingFields: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        emails: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ address: Schema.optionalKey(Schema.String) }),
                          ),
                        ),
                        contactManager: Schema.optionalKey(Schema.String),
                        phones: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    contact: {
                      _id: '673c76df47a6c9b89dd263d8',
                      createdAt: '2024-11-19T11:30:39.710Z',
                      name: 'John Doe',
                      channels: [
                        {
                          name: 'widget',
                          visitor: {
                            visitorId: '673c76df1e2e6feb77939c70',
                            source: { type: 'widget' },
                          },
                          blocked: false,
                          verified: true,
                          details: { type: 'widget', destination: 'example.com' },
                          lastChat: { _id: 'ixnGsLNT8rTL9eYY3', ts: '2024-11-19T11:30:39.724Z' },
                          field: 'email',
                          value: 'mail@example.com',
                          verifiedAt: '2024-11-19T11:31:58.997Z',
                        },
                      ],
                      customFields: {
                        'social-number': '123456-12345',
                        address: 'P.O. Box 123 3456 Home Rd. Somewhere in the world',
                        'zip-code': '123456-099',
                      },
                      unknown: false,
                      _updatedAt: '2024-11-19T11:33:55.424Z',
                      lastChat: { _id: 'ixnGsLNT8rTL9eYY3', ts: '2024-11-19T11:30:39.724Z' },
                      conflictingFields: [],
                      emails: [{ address: 'mail@example.com' }],
                      contactManager: 'cbTgcixmLxYSdFmmZ',
                      phones: [],
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Required Parameter': {
                  value: {
                    success: false,
                    error: "error: must have required property 'contactId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Empty contact': {
                  value: {
                    success: false,
                    error: 'must pass "isNotEmpty" keyword validation [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactId: Schema.String.annotate({ jsonSchemaExamples: ['673c76df47a6c9b89dd263d8'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.search',
    describeRoute({
      summary: 'Search Omnichannel Contacts',
      tags: ['Omnichannel Contacts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contacts: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          createdAt: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          emails: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({ address: Schema.optionalKey(Schema.String) }),
                            ),
                          ),
                          phones: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          channels: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                name: Schema.optionalKey(Schema.String),
                                visitor: Schema.optionalKey(
                                  Schema.Struct({
                                    visitorId: Schema.optionalKey(Schema.String),
                                    source: Schema.optionalKey(
                                      Schema.Struct({ type: Schema.optionalKey(Schema.String) }),
                                    ),
                                  }),
                                ),
                                blocked: Schema.optionalKey(Schema.Boolean),
                                verified: Schema.optionalKey(Schema.Boolean),
                                details: Schema.optionalKey(
                                  Schema.Struct({
                                    type: Schema.optionalKey(Schema.String),
                                    destination: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                                lastChat: Schema.optionalKey(
                                  Schema.Struct({
                                    _id: Schema.optionalKey(Schema.String),
                                    ts: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                              }),
                            ),
                          ),
                          customFields: Schema.optionalKey(
                            Schema.Struct({ 'social-number': Schema.optionalKey(Schema.String) }),
                          ),
                          unknown: Schema.optionalKey(Schema.Boolean),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          conflictingFields: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          lastChat: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              ts: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          contactManager: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    contacts: [
                      {
                        _id: '673be1711e2e6feb77939a7b',
                        createdAt: '2024-11-19T00:53:05.468Z',
                        name: 'Boris Doe',
                        emails: [{ address: 'boris@doe.com' }],
                        phones: [],
                        channels: [
                          {
                            name: 'widget',
                            visitor: {
                              visitorId: '673be2101e2e6feb77939a7f',
                              source: { type: 'widget' },
                            },
                            blocked: false,
                            verified: false,
                            details: { type: 'widget', destination: 'example.com' },
                            lastChat: { _id: 'NMee5zFPv62N7RAhh', ts: '2024-11-19T00:55:46.723Z' },
                          },
                        ],
                        customFields: { 'social-number': '45600-00' },
                        unknown: false,
                        _updatedAt: '2024-11-19T00:56:43.140Z',
                        conflictingFields: [],
                        lastChat: { _id: 'NMee5zFPv62N7RAhh', ts: '2024-11-19T00:55:46.723Z' },
                        contactManager: {
                          _id: 'mAwAgmNndK7SHnQ89',
                          name: 'Jane',
                          username: 'Jane',
                        },
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: 'must be number [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: 'must be boolean [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      operationId: 'get-api-v1-omnichannel-contacts.search',
      description:
        'Retrieve a list of omnichannel contacts based on search criteria like name, email or phone number.\nPermission required: `view-livechat-contact`.\n\n**Note**: Ensure to URL-encode special characters such as `@`, `+`, `/`, and `*` in query parameters to prevent issues with the endpoint. For example, encode email addresses as `mail%40example.com` instead of `mail@example.com`.',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
          searchText: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['John'] })),
          unknown: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.channels',
    describeRoute({
      summary: 'Get channels grouped by contact name',
      tags: ['Omnichannel Contacts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    channels: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(Schema.String),
                          visitor: Schema.optionalKey(
                            Schema.Struct({
                              visitorId: Schema.optionalKey(Schema.String),
                              source: Schema.optionalKey(
                                Schema.Struct({ type: Schema.optionalKey(Schema.String) }),
                              ),
                            }),
                          ),
                          blocked: Schema.optionalKey(Schema.Boolean),
                          verified: Schema.optionalKey(Schema.Boolean),
                          details: Schema.optionalKey(
                            Schema.Struct({
                              type: Schema.optionalKey(Schema.String),
                              destination: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          lastChat: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              ts: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          field: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                          verifiedAt: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    channels: [
                      {
                        name: 'widget',
                        visitor: { visitorId: '234567987655weygcbg', source: { type: 'widget' } },
                        blocked: false,
                        verified: true,
                        details: { type: 'widget', destination: 'example.com' },
                        lastChat: { _id: 'sdfgjhgfdfeG', ts: '2024-11-22T14:53:36.500Z' },
                        field: 'email',
                        value: 'example@mail.com',
                        verifiedAt: '2024-11-22T14:55:21.354Z',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Bad Request Example': {
                  value: {
                    success: false,
                    error: "must have required property 'contactId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Unauthorized Example ': {
                  value: { success: false, error: 'You must be logged in to do this.' },
                },
              },
            },
          },
        },
      },
      operationId: 'get-api-v1-omnichannel-contacts.channels',
      description:
        'Get channels grouped by contact name.\nPermission required: `view-livechat-contact`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.1.0             | Added       |',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactId: Schema.String.annotate({ jsonSchemaExamples: ['673653b997f0fbcd657f0ebf'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.history',
    describeRoute({
      summary: 'Get Contact History',
      tags: ['Omnichannel Contacts'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'contactId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: 'User does not have the permissions required for this action',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'get-api-v1-omnichannel-contacts.history',
      description:
        "Get contact's history. Permission required: `view-livechat-contact-history`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|6.1.0             | Added       |",
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
          contactId: Schema.String.annotate({ jsonSchemaExamples: ['673653b997f0fbcd657f0ebf'] }),
          source: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['widget'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/omnichannel/contacts.checkExistence',
    describeRoute({
      summary: 'Check Contacts Existence',
      tags: ['Omnichannel Contacts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    exists: Schema.optionalKey(Schema.Boolean),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Contact found': { value: { exists: true, success: true } },
                'contact not found': { value: { exists: false, success: true } },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Error from missing query parameters': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'contactId'\n must have required property 'email'\n must have required property 'phone'\n must match exactly one schema in oneOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'get-api-v1-omnichannel-contacts.checkExistence',
      description:
        'This identifies whether a contact is already registered using a given query parameter such as `email` or `phone` or `contactId`.\n**Note**: You must provide only one of the parameters in the request.\n\n**Required permission**: `view-livechat-contact`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.2.0             | Added       |',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['673c76df47a6c9b89dd263d8'] }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['example@mail.com'] }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['01234567843'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.block',
    describeRoute({
      summary: 'Block Omnichannel Contact',
      tags: ['Omnichannel Contacts'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'visitor' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': { value: { success: false, error: 'error-contact-not-found' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-omnichannel-contacts.block',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nUse this endpoint to block an Omnichannel on a specific channel. Permission required: `block-livechat-contact`',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          visitor: Schema.Struct({
            visitorId: Schema.String.annotate({
              description:
                "Enter the visitor ID of the contact that you want to block. To get the visitor ID, you can use the <a href='https://developer.rocket.chat/apidocs/search-omnichannel-contacts' target='_blank'>Search Omnichannel Contacts</a> endpoint.",
              jsonSchemaExamples: ['68f0d2c201e202fefed83672'],
            }),
            source: Schema.Struct({
              type: Schema.String.annotate({
                description: 'Enter the type of channel from which you want to block the contact.',
                jsonSchemaExamples: ['widget'],
              }),
            }).annotate({
              description:
                "The source object contains the channels from which you want to block the contact. To get the room types, you can use the <a href='https://developer.rocket.chat/apidocs/view-omnichannel-room-sources' target='_blank'>View Omnichannel Room Sources</a> endpoint.",
            }),
          }).annotate({
            description:
              'The visitor object contains the details of the contact that you want to block.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/contacts.unblock',
    describeRoute({
      summary: 'Unblock Omnichannel Contact',
      tags: ['Omnichannel Contacts'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'visitor' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': { value: { success: false, error: 'error-contact-not-found' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-omnichannel-contacts.unblock',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nUse this endpoint to unblock an Omnichannel on a specific channel. Permission required: `unblock-livechat-contact`',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          visitor: Schema.Struct({
            visitorId: Schema.String.annotate({
              description: 'Enter the visitor ID of the contact that you want to unblock.',
              jsonSchemaExamples: ['68f0d2c201e202fefed83672'],
            }),
            source: Schema.Struct({
              type: Schema.String.annotate({
                description:
                  'Enter the type of channel from which you want to unblock the contact.',
                jsonSchemaExamples: ['widget'],
              }),
            }).annotate({
              description:
                'The source object contains the channels from which you want to unblock the contact.',
            }),
          }).annotate({
            description:
              'The visitor object contains the details of the contact that you want to unblock.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agent-overview',
    describeRoute({
      summary: 'Get Agent Analytics Overview',
      description:
        'Get the analytics overview for the agents in your workspace.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0             | Added       |',
      operationId: 'get-api-v1-livechat-analytics-agent-overview',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    head: Schema.optionalKey(
                      Schema.Array(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
                    ),
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    head: [{ name: 'Agent' }, { name: 'Total_messages' }],
                    data: [
                      { name: 'kim', value: '25' },
                      { name: 'jane', value: '50' },
                      { name: 'baek', value: '44' },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'name' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: "must have required property 'from' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 3': {
                  value: {
                    success: false,
                    error: "must have required property 'to' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Statistics'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          from: Schema.String,
          to: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/overview',
    describeRoute({
      summary: 'Get Analytics Overview',
      description:
        'Get the overview of omnichannel analytics in your workspace.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0             | Added       |',
      operationId: 'get-api-v1-livechat-analytics-overview',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      title: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(
                        Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]),
                      ),
                    }),
                  ),
                ),
              ),
              examples: {
                'Success Example': {
                  value: [
                    { title: 'Total_conversations', value: 1086 },
                    { title: 'Open_conversations', value: 119 },
                    { title: 'On_Hold_conversations', value: 1 },
                    { title: 'Total_messages', value: 4892 },
                    { title: 'Busiest_day', value: 'Tuesday' },
                    { title: 'Conversations_per_day', value: '0.74' },
                    { title: 'Busiest_time', value: '7AM- 8AM' },
                  ],
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'name' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: "must have required property 'from' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 3': {
                  value: {
                    success: false,
                    error: "must have required property 'to' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Statistics'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          from: Schema.String,
          to: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/config',
    describeRoute({
      tags: ['Livechat'],
      summary: 'Get Livechat Configurations',
      description:
        'Get Livechat widget configuration information and additional visitor data.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0             | Added       |',
      operationId: 'get-api-v1-livechat-config',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    config: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(Schema.Boolean),
                        settings: Schema.optionalKey(
                          Schema.Struct({
                            registrationForm: Schema.optionalKey(Schema.Boolean),
                            allowSwitchingDepartments: Schema.optionalKey(Schema.Boolean),
                            nameFieldRegistrationForm: Schema.optionalKey(Schema.Boolean),
                            emailFieldRegistrationForm: Schema.optionalKey(Schema.Boolean),
                            displayOfflineForm: Schema.optionalKey(Schema.Boolean),
                            videoCall: Schema.optionalKey(Schema.Boolean),
                            fileUpload: Schema.optionalKey(Schema.Boolean),
                            language: Schema.optionalKey(Schema.String),
                            transcript: Schema.optionalKey(Schema.Boolean),
                            historyMonitorType: Schema.optionalKey(Schema.String),
                            forceAcceptDataProcessingConsent: Schema.optionalKey(Schema.Boolean),
                            showConnecting: Schema.optionalKey(Schema.Boolean),
                            agentHiddenInfo: Schema.optionalKey(Schema.Boolean),
                            clearLocalStorageWhenChatEnded: Schema.optionalKey(Schema.Boolean),
                            limitTextLength: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                        theme: Schema.optionalKey(
                          Schema.Struct({
                            title: Schema.optionalKey(Schema.String),
                            color: Schema.optionalKey(Schema.String),
                            offlineTitle: Schema.optionalKey(Schema.String),
                            offlineColor: Schema.optionalKey(Schema.String),
                            actionLinks: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  icon: Schema.optionalKey(Schema.String),
                                  i18nLabel: Schema.optionalKey(Schema.String),
                                  method_id: Schema.optionalKey(Schema.String),
                                  params: Schema.optionalKey(Schema.String),
                                }),
                              ),
                            ),
                          }),
                        ),
                        messages: Schema.optionalKey(
                          Schema.Struct({
                            offlineMessage: Schema.optionalKey(Schema.String),
                            offlineSuccessMessage: Schema.optionalKey(Schema.String),
                            offlineUnavailableMessage: Schema.optionalKey(Schema.String),
                            conversationFinishedMessage: Schema.optionalKey(Schema.String),
                            transcriptMessage: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        survey: Schema.optionalKey(
                          Schema.Struct({
                            items: Schema.optionalKey(Schema.Array(Schema.String)),
                            values: Schema.optionalKey(Schema.Array(Schema.String)),
                          }),
                        ),
                        departments: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                              showOnRegistration: Schema.optionalKey(Schema.Boolean),
                              showOnOfflineForm: Schema.optionalKey(Schema.Boolean),
                              departmentsAllowedToForward: Schema.optionalKey(
                                Schema.Array(Schema.String),
                              ),
                            }),
                          ),
                        ),
                        online: Schema.optionalKey(Schema.Boolean),
                        guest: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                            token: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        room: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            servedBy: Schema.optionalKey(
                              Schema.Struct({
                                _id: Schema.optionalKey(Schema.String),
                                username: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            open: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                        agent: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            emails: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  address: Schema.optionalKey(Schema.String),
                                  verified: Schema.optionalKey(Schema.Boolean),
                                }),
                              ),
                            ),
                            name: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    config: {
                      enabled: true,
                      settings: {
                        registrationForm: true,
                        allowSwitchingDepartments: false,
                        nameFieldRegistrationForm: true,
                        emailFieldRegistrationForm: true,
                        displayOfflineForm: true,
                        videoCall: false,
                        fileUpload: true,
                        language: '',
                        transcript: false,
                        historyMonitorType: 'url',
                        forceAcceptDataProcessingConsent: false,
                        showConnecting: true,
                        agentHiddenInfo: false,
                        clearLocalStorageWhenChatEnded: false,
                        limitTextLength: false,
                      },
                      theme: {
                        title: 'Rocket.Chat',
                        color: '#C1272D',
                        offlineTitle: 'Leave a message',
                        offlineColor: '#666666',
                        actionLinks: [
                          {
                            icon: 'icon-videocam',
                            i18nLabel: 'Accept',
                            method_id: 'createLivechatCall',
                            params: '',
                          },
                          {
                            icon: 'icon-cancel',
                            i18nLabel: 'Decline',
                            method_id: 'denyLivechatCall',
                            params: '',
                          },
                        ],
                      },
                      messages: {
                        offlineMessage: '',
                        offlineSuccessMessage: '',
                        offlineUnavailableMessage: '',
                        conversationFinishedMessage: '',
                        transcriptMessage: '',
                      },
                      survey: {
                        items: [
                          'satisfaction',
                          'agentKnowledge',
                          'agentResposiveness',
                          'agentFriendliness',
                        ],
                        values: ['1', '2', '3', '4', '5'],
                      },
                      departments: [
                        {
                          _id: '652882d8a2f73c7460e18dc4',
                          name: 'Support',
                          showOnRegistration: false,
                          showOnOfflineForm: false,
                          departmentsAllowedToForward: [],
                        },
                        {
                          _id: '64181a0728384134ed600dcc',
                          name: 'Lost',
                          showOnRegistration: false,
                          showOnOfflineForm: false,
                          departmentsAllowedToForward: [],
                        },
                      ],
                      online: true,
                      guest: {
                        _id: '2KNu66RPCwxA4ncy7',
                        username: 'guest-3',
                        token: 'iNKE8a6k6cjbqWhWd',
                        name: 'Livechat Visitor',
                      },
                      room: {
                        _id: 'zRAeTszXor8CCPceB',
                        servedBy: { _id: '7Gm3PoFCJWTCJ68XR', username: 'livechat.agent' },
                        open: true,
                      },
                      agent: {
                        _id: '7Gm3PoFCJWTCJ68XR',
                        emails: [{ address: 'agent@rocket.chat', verified: true }],
                        name: 'Livechat Agent',
                        username: 'livechat.agent',
                      },
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          department: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/rooms',
    describeRoute({
      summary: 'Get List of Omnichannel Rooms',
      description:
        "Retrieves a list of Omnichannel rooms. You can use the available query parameters to filter the response.\nAt least one of the following permissions is required:\n* `view-livechat-rooms`\n* `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|7.0.0             | Remove support of filtering by agent's username |\n|2.4.0             | Added support to the parameter `roomName`|\n|2.0.0             | Added       |",
      operationId: 'get-api-v1-livechat-rooms',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    rooms: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          lm: Schema.optionalKey(Schema.String),
                          fname: Schema.optionalKey(Schema.String),
                          t: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          v: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              token: Schema.optionalKey(Schema.String),
                              status: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          servedBy: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              ts: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          cl: Schema.optionalKey(Schema.Boolean),
                          open: Schema.optionalKey(Schema.Boolean),
                          waitingResponse: Schema.optionalKey(Schema.Boolean),
                          departmentId: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          lastMessage: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              rid: Schema.optionalKey(Schema.String),
                              msg: Schema.optionalKey(Schema.String),
                              token: Schema.optionalKey(Schema.String),
                              alias: Schema.optionalKey(Schema.String),
                              ts: Schema.optionalKey(Schema.String),
                              u: Schema.optionalKey(
                                Schema.Struct({
                                  _id: Schema.optionalKey(Schema.String),
                                  username: Schema.optionalKey(Schema.String),
                                  name: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              _updatedAt: Schema.optionalKey(Schema.String),
                              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              newRoom: Schema.optionalKey(Schema.Boolean),
                              showConnecting: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                          metrics: Schema.optionalKey(
                            Schema.Struct({
                              v: Schema.optionalKey(
                                Schema.Struct({ lq: Schema.optionalKey(Schema.String) }),
                              ),
                            }),
                          ),
                          livechatData: Schema.optionalKey(
                            Schema.Struct({ docId: Schema.optionalKey(Schema.String) }),
                          ),
                          tags: Schema.optionalKey(Schema.Array(Schema.String)),
                          name: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    rooms: [
                      {
                        _id: '9dQMveZhqxiDgCM3B',
                        msgs: 1,
                        usersCount: 1,
                        lm: '2019-08-09T20:18:02.350Z',
                        fname: 'Marcos Defendi',
                        t: 'l',
                        ts: '2019-08-09T20:18:02.108Z',
                        v: {
                          _id: 'xh45w4y7oPW5SiMJu',
                          username: 'guest-4',
                          token: 'xn5hdkyptei11m07f3me',
                          status: 'online',
                        },
                        servedBy: {
                          _id: '3kyWm8PsmwhC7xgwg',
                          username: 'marcos',
                          ts: '2019-08-09T20:18:02.109Z',
                        },
                        cl: false,
                        open: true,
                        waitingResponse: true,
                        departmentId: 'xnmXQmytuvxp2TuSC',
                        _updatedAt: '2019-08-09T20:19:34.856Z',
                        lastMessage: {
                          _id: 'TBEz7zSCBaKsfyrzc',
                          rid: '9dQMveZhqxiDgCM3B',
                          msg: 'Hello',
                          token: 'xn5hdkyptei11m07f3me',
                          alias: 'Marcos Defendi',
                          ts: '2019-08-09T20:18:02.350Z',
                          u: {
                            _id: 'xh45w4y7oPW5SiMJu',
                            username: 'guest-4',
                            name: 'Marcos Defendi',
                          },
                          _updatedAt: '2019-08-09T20:18:02.383Z',
                          mentions: [],
                          channels: [],
                          newRoom: false,
                          showConnecting: false,
                        },
                        metrics: { v: { lq: '2019-08-09T20:18:02.350Z' } },
                        livechatData: { docId: '0310584343112' },
                        tags: ['rocket', 'chat'],
                        name: 'Marcos Defendi',
                      },
                    ],
                    count: 1,
                    offset: 1,
                    total: 7,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Rooms'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agents: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          departmentId: Schema.optionalKey(Schema.String),
          open: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          createdAt: Schema.optionalKey(Schema.String),
          closedAt: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
          customFields: Schema.optionalKey(Schema.String),
          roomName: Schema.optionalKey(Schema.String),
          onhold: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          queued: Schema.optionalKey(Schema.String),
          units: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/room',
    describeRoute({
      summary: 'Get or Create Omnichannel Rooms',
      description:
        "Get the data of an existing room of a visitor. If a room doesn't exist for the visitor, a new room is created.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown query parameters return `400`. Validation error messages changed. |",
      operationId: 'get-api-v1-livechat-room',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    room: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        fname: Schema.optionalKey(Schema.String),
                        t: Schema.optionalKey(Schema.String),
                        v: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                            token: Schema.optionalKey(Schema.String),
                            status: Schema.optionalKey(Schema.String),
                            lastMessageTs: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        departmentId: Schema.optionalKey(Schema.String),
                        default: Schema.optionalKey(Schema.Boolean),
                        ro: Schema.optionalKey(Schema.Boolean),
                        sysMes: Schema.optionalKey(Schema.Boolean),
                        open: Schema.optionalKey(Schema.Boolean),
                        msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        ts: Schema.optionalKey(Schema.String),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        lm: Schema.optionalKey(Schema.String),
                        customFields: Schema.optionalKey(
                          Schema.Struct({
                            salesforceCrmContactId: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        cl: Schema.optionalKey(Schema.Boolean),
                        departmentAncestors: Schema.optionalKey(Schema.Array(Schema.String)),
                        lastMessage: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            rid: Schema.optionalKey(Schema.String),
                            msg: Schema.optionalKey(Schema.String),
                            token: Schema.optionalKey(Schema.String),
                            alias: Schema.optionalKey(Schema.String),
                            ts: Schema.optionalKey(Schema.String),
                            u: Schema.optionalKey(
                              Schema.Struct({
                                _id: Schema.optionalKey(Schema.String),
                                username: Schema.optionalKey(Schema.String),
                                name: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            _updatedAt: Schema.optionalKey(Schema.String),
                            urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            md: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  type: Schema.optionalKey(Schema.String),
                                  value: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.Struct({
                                        type: Schema.optionalKey(Schema.String),
                                        value: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            newRoom: Schema.optionalKey(Schema.Boolean),
                            showConnecting: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                        metrics: Schema.optionalKey(
                          Schema.Struct({
                            reaction: Schema.optionalKey(
                              Schema.Struct({
                                fd: Schema.optionalKey(Schema.String),
                                ft: Schema.optionalKey(Schema.Number),
                                tt: Schema.optionalKey(Schema.Number),
                              }),
                            ),
                            response: Schema.optionalKey(
                              Schema.Struct({
                                avg: Schema.optionalKey(Schema.Number),
                                fd: Schema.optionalKey(Schema.String),
                                ft: Schema.optionalKey(Schema.Number),
                                total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                tt: Schema.optionalKey(Schema.Number),
                              }),
                            ),
                            v: Schema.optionalKey(
                              Schema.Struct({ lq: Schema.optionalKey(Schema.String) }),
                            ),
                            servedBy: Schema.optionalKey(
                              Schema.Struct({ lr: Schema.optionalKey(Schema.String) }),
                            ),
                          }),
                        ),
                        servedBy: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                            ts: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        waitingResponse: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    newRoom: Schema.optionalKey(Schema.Boolean),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    room: {
                      _id: 'kCJDd5peKiZnGJLPq',
                      fname: 'Mary',
                      t: 'l',
                      v: {
                        _id: '47Dajwh9DjpnTAugW',
                        username: 'guest-165',
                        token: '8s7e9ony6ctl27e1qf8kue',
                        status: 'offline',
                        lastMessageTs: '2021-07-09T20:20:58.755Z',
                      },
                      departmentId: 'CAJioQNAvLnYWTy8i',
                      default: false,
                      ro: false,
                      sysMes: true,
                      open: true,
                      msgs: 7,
                      ts: '2021-07-09T20:12:19.795Z',
                      _updatedAt: '2021-07-09T20:21:07.334Z',
                      lm: '2021-07-09T20:20:58.755Z',
                      customFields: { salesforceCrmContactId: '0032y000009mtOIAAY' },
                      usersCount: 2,
                      cl: false,
                      departmentAncestors: ['sriw2wmP2Zz2pPrre'],
                      lastMessage: {
                        _id: 'SgrsSm3HNGrG5xTmk',
                        rid: 'kCJDd5peKiZnGJLPq',
                        msg: 'd',
                        token: '8s7e9ony6ctl27e1qf8kue',
                        alias: 'Mary',
                        ts: '2021-07-09T20:20:58.755Z',
                        u: { _id: '47Dajwh9DjpnTAugW', username: 'guest-165', name: 'Mary' },
                        _updatedAt: '2021-07-09T20:20:58.896Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [{ type: 'PARAGRAPH', value: [{ type: 'PLAIN_TEXT', value: 'd' }] }],
                        newRoom: false,
                        showConnecting: true,
                      },
                      metrics: {
                        reaction: { fd: '2021-07-09T20:19:53.243Z', ft: 23.821, tt: 24.006 },
                        response: {
                          avg: 226.4365,
                          fd: '2021-07-09T20:19:53.243Z',
                          ft: 452.688,
                          total: 2,
                          tt: 452.873,
                        },
                        v: { lq: '2021-07-09T20:20:58.755Z' },
                        servedBy: { lr: '2021-07-09T20:19:53.077Z' },
                      },
                      servedBy: {
                        _id: 'XycfA5CetCPuEjqxw',
                        username: 'jane.doe',
                        ts: '2021-07-09T20:19:29.422Z',
                      },
                      waitingResponse: true,
                    },
                    newRoom: false,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'token' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: 'must NOT have additional properties [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
      },
      tags: ['Omnichannel Rooms'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          rid: Schema.optionalKey(Schema.String),
          agentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.close',
    describeRoute({
      summary: 'Close Omnichannel Room by Visitor',
      description: 'If you are a visitor, use this endpoint to close the room.',
      operationId: 'post-api-v1-livechat-room.close',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    rid: Schema.optionalKey(Schema.String),
                    comment: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: { rid: 'XFzMqgn33DcsQkpJp', comment: 'Closed by visitor', success: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'token' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: "must have required property 'rid' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
      },
      tags: ['Omnichannel Rooms'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.String.annotate({
            description: 'The room ID.',
            jsonSchemaExamples: ['XFzMqgn33DcsQkpJp'],
          }),
          token: Schema.String.annotate({
            description: 'The visitor token.',
            jsonSchemaExamples: ['iNKE8a6k6cjbqWhWd'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.closeByUser',
    describeRoute({
      summary: 'Close Omnichannel Room',
      description:
        'If you are an Omnichannel user (agent, manager), use this endpoint to close the room.',
      operationId: 'post-api-v1-livechat-room.closeByUser',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Invalid parameter': {
                  value: {
                    success: false,
                    error: "must have required property 'rid' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Room already closed': {
                  value: { success: false, error: 'error-room-already-closed' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      tags: ['Omnichannel Rooms'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.String.annotate({
            description: 'Enter the room ID.',
            jsonSchemaExamples: ['8ceKgWvo5qT5TrCRN'],
          }),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Add a description for closing the room. It is required when the [`Request comment when closing conversation`](https://docs.rocket.chat/docs/omnichannel-admins-guide) setting is enabled.',
            }),
          ),
          forceClose: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Use this parameter to forcefully close a room. Before using this parameter, make sure to enable the [`Force Close Conversation API`](https://docs.rocket.chat/v1/docs/omnichannel-admins-guide#api) setting in **Manage > Workspace > Settings > Omnichannel > API**. Exercise caution when using this parameter and reserve it for situations involving misconfigured rooms.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Add [tags](https://docs.rocket.chat/docs/tags).',
            }),
          ),
          generateTranscriptPdf: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enter whether you want to generate a conversation transcript PDF.',
            }),
          ),
          transcriptEmail: Schema.optionalKey(
            Schema.Struct({
              sendToVisitor: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Enter whether you want to send the transcript to the visitor.',
                }),
              ),
              requestData: Schema.optionalKey(
                Schema.Struct({
                  email: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Enter the visitor's email ID to whom you want to send the transcript.",
                    }),
                  ),
                  subject: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Enter a subject for the email.' }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/room.join',
    describeRoute({
      summary: 'Join Omnichannel Room',
      description:
        'Call this endpoint to join an Omnichannel room.\nPermission required: `view-l-room`',
      operationId: 'get-api-v1-livechat-room.join',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'roomId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': { value: { success: false, error: 'error-invalid-room' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Rooms'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.saveInfo',
    describeRoute({
      summary: 'Update Omnichannel Room',
      description:
        'Edit an Omnichannel room. Update the topic, tags, and other details.\nPermission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.3.0            | Added       |',
      operationId: 'post-api-v1-livechat-room.saveInfo',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'guestData' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: "must have required property 'roomData' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Rooms'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guestData: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.String.annotate({ description: 'The guest ID.' }),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name  of the guest.' }),
              ),
              email: Schema.optionalKey(
                Schema.String.annotate({ description: 'The email of the guest.' }),
              ),
              phone: Schema.optionalKey(
                Schema.String.annotate({ description: 'The contact of the guest. ' }),
              ),
              livechatData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: 'Custom fields information.' }),
              ),
            }),
          ),
          roomData: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.String.annotate({ description: 'The room ID.' }),
              topic: Schema.optionalKey(
                Schema.String.annotate({ description: 'The topic of the room.' }),
              ),
              tags: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'An array of tags to be associated with the room.',
                }),
              ),
              priorityId: Schema.optionalKey(
                Schema.String.annotate({ description: 'The priority ID of the room.' }),
              ),
              slaId: Schema.optionalKey(
                Schema.String.annotate({ description: 'The SLA priority ID of the room.' }),
              ),
              livechatData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: 'Custom fields information.' }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.forward',
    describeRoute({
      summary: 'Forward Omnichannel Room',
      description:
        'Use this endpoint to transfer  a chat to another department or agent. When transfering the chat to another department, you can also specify a default agent in that department to receive the chat if  an [auto-assignment routing algorithm](https://docs.rocket.chat/docs/queue-types-routing-algorithm) is enabled.\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 7.10.0  | Added support for selecting a default agent when transferring chat to another department.         |',
      operationId: 'post-api-v1-livechat-room.forward',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    success: false,
                    error: "must have required property 'roomId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      tags: ['Omnichannel Rooms'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({ description: 'The room ID.' }),
          userId: Schema.optionalKey(Schema.String.annotate({ description: 'The new agent ID.' })),
          departmentId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The new department ID.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/transfer.history/:rid',
    describeRoute({
      summary: 'Get Department Transfer History',
      description:
        'Retrieve the conversation transfer history from one department to another.\nPermission required: `view-livechat-rooms`',
      operationId: 'get-api-v1-livechat-transfer.history-:rid',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    history: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    data: Schema.optionalKey(
                      Schema.Struct({
                        history: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              transferredBy: Schema.optionalKey(
                                Schema.Struct({
                                  _id: Schema.optionalKey(Schema.String),
                                  username: Schema.optionalKey(Schema.String),
                                  name: Schema.optionalKey(Schema.String),
                                  type: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              ts: Schema.optionalKey(Schema.String),
                              scope: Schema.optionalKey(Schema.String),
                              previousDepartment: Schema.optionalKey(Schema.String),
                              nextDepartment: Schema.optionalKey(
                                Schema.Struct({
                                  _id: Schema.optionalKey(Schema.String),
                                  name: Schema.optionalKey(Schema.String),
                                }),
                              ),
                            }),
                          ),
                        ),
                        count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        success: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    history: [{}],
                    count: 0,
                    offset: 0,
                    data: {
                      history: [
                        {
                          transferredBy: {
                            _id: 'string',
                            username: 'string',
                            name: 'string',
                            type: 'string',
                          },
                          ts: 'string',
                          scope: 'string',
                          previousDepartment: 'string',
                          nextDepartment: { _id: 'string', name: 'string' },
                        },
                      ],
                      count: 0,
                      offset: 0,
                      total: 0,
                      success: true,
                    },
                    total: 0,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Rooms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.survey',
    describeRoute({
      summary: 'Survey Omnichannel Room',
      description: 'Provide feedback on an Omnichannel room.',
      operationId: 'post-api-v1-livechat-room.survey',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    rid: Schema.optionalKey(Schema.String),
                    data: Schema.optionalKey(
                      Schema.Struct({ additionalFeedback: Schema.optionalKey(Schema.String) }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    rid: 'gMMeBpWyLeowCrzBv',
                    data: { additionalFeedback: 'Thankszzzzz' },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'token' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
      },
      tags: ['Omnichannel Rooms'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.String.annotate({ description: 'The room ID.' }),
          token: Schema.String.annotate({ description: 'The visitor token.' }),
          data: Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.String),
            }),
          ).annotate({
            description: 'An array of object with `name` and `value` to provide feedback.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.onHold',
    describeRoute({
      summary: 'Put Omnichannel Room on Hold',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nPut an active conversation on hold.',
      operationId: 'post-api-v1-livechat-room.onHold',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'roomId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      tags: ['Omnichannel Rooms'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({ description: 'Active Omnichannel room ID.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/upload/:rid',
    describeRoute({
      summary: 'Upload Files to Room',
      description: 'Upload files to an Omnichannel room.',
      operationId: 'post-api-v1-livechat-upload',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    rid: Schema.optionalKey(Schema.String),
                    msg: Schema.optionalKey(Schema.String),
                    token: Schema.optionalKey(Schema.String),
                    file: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        type: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    attachments: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          ts: Schema.optionalKey(Schema.String),
                          title: Schema.optionalKey(Schema.String),
                          title_link: Schema.optionalKey(Schema.String),
                          title_link_download: Schema.optionalKey(Schema.Boolean),
                          image_dimensions: Schema.optionalKey(
                            Schema.Struct({
                              width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }),
                          ),
                          image_preview: Schema.optionalKey(Schema.String),
                          image_url: Schema.optionalKey(Schema.String),
                          image_type: Schema.optionalKey(Schema.String),
                          image_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          type: Schema.optionalKey(Schema.String),
                          description: Schema.optionalKey(Schema.String),
                          descriptionMd: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                type: Schema.optionalKey(Schema.String),
                                value: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      type: Schema.optionalKey(Schema.String),
                                      value: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    alias: Schema.optionalKey(Schema.String),
                    ts: Schema.optionalKey(Schema.String),
                    u: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        username: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    _updatedAt: Schema.optionalKey(Schema.String),
                    urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    newRoom: Schema.optionalKey(Schema.Boolean),
                    showConnecting: Schema.optionalKey(Schema.Boolean),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    _id: 'CeswhhAKTQMsnEbc8',
                    rid: 'cbjQCtywHbuTYzmLx',
                    msg: '',
                    token: '932a1c3019aeeaa9b687bb04b979d',
                    file: { _id: 'uredcLri4GdehDQnD', name: 'globe.png', type: 'image/png' },
                    attachments: [
                      {
                        ts: '1970-01-01T00:00:00.000Z',
                        title: 'globe.png',
                        title_link: '/file-upload/uredcLri4GdehDQnD/globe.png',
                        title_link_download: true,
                        image_dimensions: { width: 1746, height: 1624 },
                        image_preview:
                          '/9j/2wBDAAYEBQYFBAYGzMKHSdwCQf2EhyBetVviuOVGrulRJ9NsHpQPgQH/9k=',
                        image_url: '/file-upload/uredcLri4GdehDQnD/globe.png',
                        image_type: 'image/png',
                        image_size: 562975,
                        type: 'file',
                        description: 'Here is the file',
                        descriptionMd: [
                          {
                            type: 'PARAGRAPH',
                            value: [{ type: 'PLAIN_TEXT', value: 'Here is the file' }],
                          },
                        ],
                      },
                    ],
                    alias: 'James',
                    ts: '2023-03-21T16:21:39.131Z',
                    u: { _id: '6410766605957d866e0fcf37', username: 'guest-3', name: 'James' },
                    _updatedAt: '2023-03-21T16:21:39.173Z',
                    urls: [],
                    mentions: [],
                    channels: [],
                    newRoom: false,
                    showConnecting: false,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: { 'Example 1': { value: { success: false, error: 'forbidden' } } },
            },
          },
        },
      },
      tags: ['Omnichannel Rooms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-visitor-token': Schema.String })),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.String.annotate({ description: 'The file to be uploaded.' }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The file description.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room/:rid/priority',
    describeRoute({
      summary: 'Set Omnichannel Room Priority',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nSet the priority of an Omnichannel room.\n\nPermission required: `view-l-room`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 6.0.0  | Added         |',
      operationId: 'post-api-v1-livechat-room-rid-priority',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'priorityId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Rooms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priorityId: Schema.String.annotate({ description: 'The ID of the priority to set.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/room/:rid/priority',
    describeRoute({
      summary: 'Remove Omnichannel Room Priority',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nRemove the priority set to an Omnichannel room.\n\nPermission required: `view-l-room`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 6.0.0  | Added         |',
      operationId: 'delete-api-v1-livechat-room-rid-priority',
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Rooms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/rooms.removeAllClosedRooms',
    describeRoute({
      summary: 'Remove Closed Omnichannel Rooms',
      tags: ['Omnichannel Rooms'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    removedRooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: { 'Example 1': { value: { removedRooms: 19, success: true } } },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: 'User does not have the permissions required for this action',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'post-api-v1-livechat-rooms.removeAllClosedRooms',
      description:
        'Use this endpoint to remove closed Omnichannel rooms. \n\nPermission required: `remove-closed-livechat-rooms`. (On the workspace UI, go to **Manage** > **Workspace** > **Permissions**. Search for the `Remove All Closed Omnichannel Rooms` permission. By default, livechat managers and monitors have this permission.)\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|7.11.0            | Added       |',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/rooms.delete',
    describeRoute({
      summary: 'Remove a Closed Omnichannel Room',
      tags: ['Omnichannel Rooms'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    errorType: Schema.optionalKey(Schema.String),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    errorType: 'error-invalid-params',
                    error: "must have required property 'roomId'",
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-livechat-rooms.delete',
      description:
        'Use this endpoint to delete a specific closed Omnichannel room from the workspace. Permission required: `remove-closed-livechat-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.12.0            | Added       |',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({
            description: 'Enter the ID of the closed livechat room that you want to delete.',
            jsonSchemaExamples: ['nXHYnNu38qKRRtZDi'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/room.resumeOnHold',
    describeRoute({
      summary: 'Resume Room On-Hold',
      tags: ['Omnichannel Rooms'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'roomId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-livechat-room.resumeOnHold',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nUse this endpoint to resume a room that was on-hold. Permission required: `view-l-room`',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({
            description: 'Enter the Omnichannel room ID that you want to resume.',
            jsonSchemaExamples: ['dCBiZX3XPWyPsa6pt'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/rooms/filters',
    describeRoute({
      summary: 'View Omnichannel Room Sources',
      tags: ['Omnichannel Rooms'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    filters: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.String),
                          id: Schema.optionalKey(Schema.String),
                          alias: Schema.optionalKey(Schema.String),
                          sidebarIcon: Schema.optionalKey(Schema.String),
                          defaultIcon: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    filters: [
                      {},
                      {
                        type: 'app',
                        id: '5e3dadaa-e774-40d8-b3a4-b93b91747168',
                        alias: 'WhatsApp Cloud',
                        sidebarIcon: 'whatsapp',
                        defaultIcon: 'whatsapp',
                      },
                      {
                        type: 'app',
                        id: '99ecc706-ca5a-4b8f-bbaf-c28de243f1db',
                        alias: 'WhatsApp Sandbox',
                        sidebarIcon: 'whatsapp',
                        defaultIcon: 'whatsapp',
                      },
                      {
                        type: 'app',
                        id: 'fc96e832-5472-49e4-aace-1521a7ebeaa6',
                        alias: 'Telegram',
                        sidebarIcon: 'telegram',
                        defaultIcon: 'telegram',
                      },
                      { type: 'sms' },
                      { type: 'widget' },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-livechat-rooms-filters',
      description:
        'Use this endpoint to view the sources of the Omnichannel rooms, for example, an app or the Livechat widget. Permission required: `view-l-room`',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/visitor/department.transfer',
    describeRoute({
      summary: 'Visitor Transfer Room',
      tags: ['Omnichannel Rooms'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    errorType: Schema.optionalKey(Schema.String),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    errorType: 'error-invalid-params',
                    error: "must have required property 'token'",
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'post-api-v1-livechat-visitor-department.transfer',
      description:
        'This endpoint can be used by visitors to transfer an ongoing chat to another department.',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({
            description: 'Enter the visitor token.',
            jsonSchemaExamples: [
              '2c9035b72dec31be7e9ccbb3cbd9952394ea41c1517b76c528d403c00a3fccf9',
            ],
          }),
          rid: Schema.String.annotate({
            description: 'Enter the room ID.',
            jsonSchemaExamples: ['dCBiZX3XPWyPsa6pt'],
          }),
          department: Schema.String.annotate({
            description: 'Enter the department ID to which you want to transfer the chat.',
            jsonSchemaExamples: ['68304887113ac52640bc1ca6'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department',
    describeRoute({
      summary: 'Get List of Departments',
      description:
        'Get a list of the departments.\nAt least one of the following permissions is required:\n* `view-livechat-departments`\n* `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `query` parameter.       |\n|2.2.0             | Added support to pagination    |\n|0.42.0            | Added       |',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    departments: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          enabled: Schema.optionalKey(Schema.Boolean),
                          name: Schema.optionalKey(Schema.String),
                          description: Schema.optionalKey(Schema.String),
                          showOnRegistration: Schema.optionalKey(Schema.Boolean),
                          showOnOfflineForm: Schema.optionalKey(Schema.Boolean),
                          requestTagBeforeClosingChat: Schema.optionalKey(Schema.Boolean),
                          email: Schema.optionalKey(Schema.String),
                          chatClosingTags: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          offlineMessageChannelName: Schema.optionalKey(Schema.String),
                          abandonedRoomsCloseCustomMessage: Schema.optionalKey(Schema.String),
                          waitingQueueMessage: Schema.optionalKey(Schema.String),
                          departmentsAllowedToForward: Schema.optionalKey(
                            Schema.Array(Schema.Struct({})),
                          ),
                          fallbackForwardDepartment: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          numAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          type: Schema.optionalKey(Schema.String),
                          businessHourId: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    departments: [
                      {
                        _id: '64181a0728384134ed600dcc',
                        enabled: true,
                        name: 'Support',
                        description: '',
                        showOnRegistration: false,
                        showOnOfflineForm: false,
                        requestTagBeforeClosingChat: false,
                        email: 'kim.jane@rocketchat.com',
                        chatClosingTags: [],
                        offlineMessageChannelName: 'Livestream',
                        abandonedRoomsCloseCustomMessage: '',
                        waitingQueueMessage: '',
                        departmentsAllowedToForward: [],
                        fallbackForwardDepartment: '',
                        _updatedAt: '2023-10-13T13:03:58.406Z',
                        numAgents: 4,
                        type: 'd',
                      },
                      {
                        _id: '649230d479f5c6e276cf4a12',
                        enabled: false,
                        name: 'Finance',
                        description: '',
                        showOnRegistration: false,
                        showOnOfflineForm: false,
                        requestTagBeforeClosingChat: false,
                        email: 'test@gmail.com',
                        chatClosingTags: [],
                        offlineMessageChannelName: '',
                        abandonedRoomsCloseCustomMessage: '',
                        waitingQueueMessage: '',
                        departmentsAllowedToForward: [],
                        fallbackForwardDepartment: '',
                        type: 'd',
                        _updatedAt: '2023-10-13T13:03:58.426Z',
                        numAgents: 3,
                        businessHourId: '650dc9cfa2f73c7460e18bea',
                      },
                    ],
                    count: 2,
                    offset: 0,
                    total: 2,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Departments'],
      operationId: 'get-api-v1-livechat-department',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          showArchived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          onlyMyDepartments: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          excludeDepartmentId: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department',
    describeRoute({
      summary: 'Register New Department',
      description:
        'Permission required: `manage-livechat-departments`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.0.0           | New fields for department updated |\n|0.42.0          | Added       |',
      operationId: 'post-api-v1-livechat-department',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    department: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(Schema.Boolean),
                        name: Schema.optionalKey(Schema.String),
                        numAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        showOnRegistration: Schema.optionalKey(Schema.Boolean),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        _id: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    agents: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          agentId: Schema.optionalKey(Schema.String),
                          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    department: {
                      enabled: false,
                      name: 'new from api',
                      numAgents: 1,
                      showOnRegistration: true,
                      _updatedAt: '2016-12-13T17:22:19.109Z',
                      _id: 'iTfLCX3qqwKgf5uqg',
                    },
                    agents: [{ agentId: 'SQafHvoFPuB57NmBD', count: 0, order: 0 }],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'department' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: "must have required property 'name' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Departments'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          department: Schema.Struct({
            enabled: Schema.Boolean.annotate({
              description:
                'Whether you want to enable the department. The value can be boolean true or false.',
            }),
            showOnRegistration: Schema.Boolean.annotate({
              description:
                'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget. The value can be boolean true or false.',
            }),
            name: Schema.String.annotate({
              description: 'The name of the department you are creating.',
            }),
            email: Schema.String.annotate({
              description: 'The email ID associated with the department.',
            }),
            showOnOfflineForm: Schema.Boolean.annotate({
              description:
                'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
            }),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'A description of your department.' }),
            ),
          }).annotate({ description: 'The object which takes the department details.' }),
          agents: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                agentId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The agent ID that you want to assign to the department.',
                  }),
                ),
                order: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Determines agent priority when multiple agents have the same chat count. Agents with lower order values are assigned chats before others.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'The object with the agent details that you want to add to the department.',
            }),
          ),
          departmentUnit: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The id of the unit to assign the department.',
                }),
              ),
            }).annotate({
              description:
                'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department/:_id',
    describeRoute({
      summary: 'Get Department Information',
      description:
        'Get information about a specific department using the department ID.\nAt least one of the following permissions is required:\n* `view-livechat-departments`\n* `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added `includeAgents` query parameter|\n|0.42.0            | Added       |',
      operationId: 'get-api-v1-livechat-department-:_id',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    department: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        enabled: Schema.optionalKey(Schema.Boolean),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        numAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        showOnRegistration: Schema.optionalKey(Schema.Boolean),
                        _updatedAt: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    agents: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          agentId: Schema.optionalKey(Schema.String),
                          departmentId: Schema.optionalKey(Schema.String),
                          username: Schema.optionalKey(Schema.String),
                          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          _updatedAt: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    department: {
                      _id: 'iTfLCX3qqwKgf5uqg',
                      enabled: false,
                      name: 'new from api',
                      description: 'creating a department',
                      numAgents: 1,
                      showOnRegistration: true,
                      _updatedAt: '2016-12-13T17:22:19.109Z',
                    },
                    agents: [
                      {
                        _id: 'DDjZbhTF74n3NBuWK',
                        agentId: 'SQafHvoFPuB57NmBD',
                        departmentId: 'iTfLCX3qqwKgf5uqg',
                        username: 'john.doe',
                        count: 0,
                        order: 0,
                        _updatedAt: '2016-12-13T17:22:19.169Z',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Departments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeAgents: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/department/:_id',
    describeRoute({
      summary: 'Update Department',
      description:
        'Update the details of a specific department.\nPermissions required:\n* `manage-livechat-departments`\n* To add agents: `add-livechat-department-agents`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added       |',
      operationId: 'put-api-v1-livechat-department-_id',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    department: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        enabled: Schema.optionalKey(Schema.Boolean),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        numAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        showOnRegistration: Schema.optionalKey(Schema.Boolean),
                        _updatedAt: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    agents: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          agentId: Schema.optionalKey(Schema.String),
                          departmentId: Schema.optionalKey(Schema.String),
                          username: Schema.optionalKey(Schema.String),
                          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          _updatedAt: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    department: {
                      _id: 'iTfLCX3qqwKgf5uqg',
                      enabled: true,
                      name: 'new from api - live',
                      description: 'update api',
                      numAgents: 1,
                      showOnRegistration: true,
                      _updatedAt: '2016-12-13T17:30:02.643Z',
                    },
                    agents: [
                      {
                        _id: 'DDjZbhTF74n3NBuWK',
                        agentId: 'SQafHvoFPuB57NmBD',
                        departmentId: 'iTfLCX3qqwKgf5uqg',
                        username: 'john.doe',
                        count: 0,
                        order: 0,
                        _updatedAt: '2016-12-13T17:30:02.656Z',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'department' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: "must have required property 'name' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Departments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          department: Schema.Struct({
            enabled: Schema.Boolean.annotate({
              description:
                'Whether you want to enable the department. The value can be boolean true or false.',
            }),
            showOnRegistration: Schema.Boolean.annotate({
              description:
                'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget.\nThe value can be boolean true or false.',
            }),
            name: Schema.String.annotate({
              description: 'The name of the department you are creating.',
            }),
            email: Schema.String.annotate({
              description: 'The email ID associated with the department.',
            }),
            showOnOfflineForm: Schema.Boolean.annotate({
              description:
                'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
            }),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'A description of your department.' }),
            ),
          }).annotate({ description: 'The object which takes the department details.' }),
          agents: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                agentId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The agent ID that you want to assign to the department.',
                  }),
                ),
                count: Schema.optionalKey(Schema.String),
                order: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          departmentUnit: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The id of the unit to assign the department.',
                }),
              ),
            }).annotate({
              description:
                'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department.\n- Providing an empty object `({})`, undefined `({ _id: undefined})`, or null `({ _id: null})` for this parameter removes the department from the associated unit.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/department/:_id',
    describeRoute({
      summary: 'Remove Department',
      description:
        'At least one of the following permissions is required:\n* `manage-livechat-departments`\n* `remove-livechat-department`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added       |',
      operationId: 'delete-api-v1-livechat-department-_id',
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Departments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department.autocomplete',
    describeRoute({
      summary: 'Autocomplete Department',
      description:
        'Search for departments by name.\n\nAt least one of the following permissions is required:\n  * `view-livechat-departments`\n  * `view-l-room`\n\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `conditions` field from the `selector` parameter.       |\n| 8.8.0   | Deprecated the `conditions` field in the `selector` parameter. |',
      operationId: 'get-api-v1-livechat-department.autocomplete',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    items: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    items: [
                      { _id: '64f0c2a1b3d4e5f6a7b8c9d0', name: 'Sales' },
                      { _id: '64f0c2a1b3d4e5f6a7b8c9d1', name: 'Support' },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: { success: false, error: "The 'selector' param is required" },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      tags: ['Omnichannel Departments'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selector: Schema.String,
          onlyMyDepartments: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          showArchived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department/:_id/agents',
    describeRoute({
      summary: 'Get Agents of Department',
      description:
        'Get the agents of a specific department. At least one of the following permissions is required:\n  * `view-livechat-departments`\n  * `view-l-room`',
      operationId: 'get-api-v1-livechat-department-:_id-agents',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    agents: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          agentId: Schema.optionalKey(Schema.String),
                          departmentId: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          departmentEnabled: Schema.optionalKey(Schema.Boolean),
                          order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          username: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    agents: [
                      {
                        _id: 'SWugWdHhcTX4G2NAP',
                        agentId: 'rocket.cat',
                        departmentId: 'BiqbQav59HD2LzXEY',
                        _updatedAt: '2021-07-14T14:58:01.013Z',
                        count: 17,
                        departmentEnabled: true,
                        order: 0,
                        username: 'rocket.cat',
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Departments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department/:_id/agents',
    describeRoute({
      summary: 'Update Agents of Department',
      description:
        'Update the agents of a specific department. At least one of the following permissions is required:\n  * `add-livechat-department-agents`\n  * `manage-livechat-departments`',
      operationId: 'post-api-v1-livechat-department-_id-agents',
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Departments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upsert: Schema.Array(
            Schema.Struct({
              agentId: Schema.String.annotate({ description: 'The agent ID.' }),
              username: Schema.String.annotate({ description: 'The user name of the agent.' }),
            }),
          ).annotate({ description: 'The object that contains the agent details.' }),
          remove: Schema.Array(Schema.Struct({})).annotate({
            description: 'The object containing the details of the agent that you want to remove.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department.listByIds',
    describeRoute({
      summary: 'Get Departments by ID',
      description:
        'Get a list of departments by department IDs. At least one of the following permissions is required:\n  * `view-livechat-departments`\n  * `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` parameter.       |',
      operationId: 'get-api-v1-livechat-department.listByIds',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    departments: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          enabled: Schema.optionalKey(Schema.Boolean),
                          name: Schema.optionalKey(Schema.String),
                          description: Schema.optionalKey(Schema.String),
                          showOnRegistration: Schema.optionalKey(Schema.Boolean),
                          showOnOfflineForm: Schema.optionalKey(Schema.Boolean),
                          requestTagBeforeClosingChat: Schema.optionalKey(Schema.Boolean),
                          email: Schema.optionalKey(Schema.String),
                          chatClosingTags: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          offlineMessageChannelName: Schema.optionalKey(Schema.String),
                          abandonedRoomsCloseCustomMessage: Schema.optionalKey(Schema.String),
                          waitingQueueMessage: Schema.optionalKey(Schema.String),
                          departmentsAllowedToForward: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          numAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          ancestors: Schema.optionalKey(Schema.Array(Schema.String)),
                          maxNumberSimultaneousChat: Schema.optionalKey(Schema.String),
                          type: Schema.optionalKey(Schema.String),
                          visitorInactivityTimeoutInSeconds: Schema.optionalKey(Schema.String),
                          parentId: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    departments: [
                      {
                        _id: '4LCeYmCHHnQ3EDBgf',
                        enabled: true,
                        name: 'Chatbot Sales',
                        description: '',
                        showOnRegistration: false,
                        showOnOfflineForm: false,
                        requestTagBeforeClosingChat: false,
                        email: 'chatbotSales@g.c',
                        chatClosingTags: [],
                        offlineMessageChannelName: '',
                        abandonedRoomsCloseCustomMessage: '',
                        waitingQueueMessage: '',
                        departmentsAllowedToForward: '',
                        _updatedAt: '2021-07-15T15:11:16.856Z',
                        numAgents: 4,
                        ancestors: [],
                      },
                      {
                        _id: 'CAJioQNAvLnYWTy8i',
                        enabled: true,
                        name: 'Support',
                        description: '',
                        showOnRegistration: true,
                        showOnOfflineForm: true,
                        requestTagBeforeClosingChat: false,
                        email: 'mary@rocket.chat',
                        maxNumberSimultaneousChat: '',
                        waitingQueueMessage: '',
                        type: 'd',
                        numAgents: 28,
                        _updatedAt: '2021-07-21T23:54:35.574Z',
                        ancestors: ['sriw2wmP2Zz2pPrre'],
                        chatClosingTags: [],
                        abandonedRoomsCloseCustomMessage: '',
                        departmentsAllowedToForward: '',
                        offlineMessageChannelName: '',
                        visitorInactivityTimeoutInSeconds: '10',
                        parentId: 'sriw2wmP2Zz2pPrre',
                      },
                      {
                        _id: 'mHcx4rbi7htAmCCR5',
                        enabled: true,
                        name: 'Chatbot Support',
                        description: '',
                        showOnRegistration: false,
                        showOnOfflineForm: false,
                        requestTagBeforeClosingChat: false,
                        email: 'chatbotSupport@g.c',
                        chatClosingTags: [],
                        offlineMessageChannelName: '',
                        abandonedRoomsCloseCustomMessage: '',
                        waitingQueueMessage: '',
                        departmentsAllowedToForward: '',
                        _updatedAt: '2021-06-28T22:10:01.371Z',
                        numAgents: 3,
                        ancestors: ['sriw2wmP2Zz2pPrre'],
                        parentId: 'sriw2wmP2Zz2pPrre',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': { value: { success: false, error: "The 'ids' param is required" } },
                'Example 2': {
                  value: { success: false, error: "The 'ids' param must be an array" },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Departments'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/amount-of-chats',
    describeRoute({
      summary: 'Get Number of Chats',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the number of chat rooms by department. Permission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-departments-amount-of-chats',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    departments: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          rooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          _id: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    departments: [
                      { rooms: 13, _id: 'NJaMpSvZFZ4NAXm3j' },
                      { rooms: 10, _id: '8MGLTfaKLCbE9CqR8' },
                      { rooms: 4, _id: 'MpAiP9PMyHwBcmALx' },
                      { rooms: 51, _id: 'Yi87Ju7eTHiZQ7CJt' },
                    ],
                    count: 4,
                    offset: 0,
                    total: 11,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Departments'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          start: Schema.String,
          end: Schema.String,
          answered: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          departmentId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['64181a0728384134ed600dcc'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/average-service-time',
    describeRoute({
      summary: 'Get Average Service Time',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nReturns average service time (in seconds) for chats by department. Permission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-departments-average-service-time',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    departments: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          averageServiceTimeInSeconds: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    departments: [
                      { _id: 'sLYp3ry7CRizaP3rJ', averageServiceTimeInSeconds: 2941 },
                      { _id: 'BiqbQav59HD2LzXEY', averageServiceTimeInSeconds: 5831 },
                      { _id: '8MGLTfaKLCbE9CqR8', averageServiceTimeInSeconds: 1635 },
                    ],
                    count: 8,
                    offset: 0,
                    total: 8,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Departments'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/average-chat-duration-time',
    describeRoute({
      summary: 'Get Average Chat Duration',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nReturns the average chat duration of each department. Permission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-departments-average-chat-duration-time',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    departments: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          averageChatDurationTimeInSeconds: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    departments: [
                      {
                        _id: '64cf6c6feb07a913d946f34d',
                        averageChatDurationTimeInSeconds: 3314449,
                      },
                      { _id: '64181a0728384134ed600dcc', averageChatDurationTimeInSeconds: 174296 },
                    ],
                    count: 2,
                    offset: 0,
                    total: 3,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Departments'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/total-service-time',
    describeRoute({
      summary: 'Get Total Service Time',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the total service time (in seconds) by department. Permission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-departments-total-service-time',
      responses: {
        '206': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    departments: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          chats: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          serviceTimeDuration: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    departments: [
                      { _id: '64181a0728384134ed600dcc', chats: 5, serviceTimeDuration: 268684 },
                      { _id: '64cf6c6feb07a913d946f34d', chats: 1, serviceTimeDuration: 2461 },
                    ],
                    count: 2,
                    offset: 0,
                    total: 2,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Departments'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/average-waiting-time',
    describeRoute({
      summary: 'Get Average Waiting Time',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the average visitor waiting time (in seconds) by department. Permission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-departments-average-waiting-time',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    departments: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          averageWaitingTimeInSeconds: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    departments: [
                      { _id: '64181a0728384134ed600dcc', averageWaitingTimeInSeconds: 199 },
                      { _id: '649230d479f5c6e276cf4a12', averageWaitingTimeInSeconds: 521 },
                    ],
                    count: 2,
                    offset: 0,
                    total: 2,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Departments'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/total-transferred-chats',
    describeRoute({
      summary: 'Get Total Transferred Chats',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the total number of transferred chats by department. Permission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-departments-total-transferred-chats',
      responses: {
        '206': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    departments: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          numberOfTransferredRooms: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          _id: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    departments: [
                      { numberOfTransferredRooms: 6, _id: 'BiqbQav59HD2LzXEY' },
                      { numberOfTransferredRooms: 27, _id: 'CAJioQNAvLnYWTy8i' },
                      { numberOfTransferredRooms: 1, _id: '8MGLTfaKLCbE9CqR8' },
                    ],
                    count: 3,
                    offset: 0,
                    total: 3,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Departments'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/total-abandoned-chats',
    describeRoute({
      summary: 'Get Total Abandoned Chats',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the total number of abandoned chats (rooms) by department. Permission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-departments-total-abandoned-chats',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    departments: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          abandonedRooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          _id: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    departments: [
                      { abandonedRooms: 3, _id: '4LCeYmCHHnQ3EDBgf' },
                      { abandonedRooms: 1, _id: '8MGLTfaKLCbE9CqR8' },
                      { abandonedRooms: 1, _id: 'Yi87Ju7eTHiZQ7CJt' },
                      { abandonedRooms: 77, _id: 'GgYvrkAF63aeQmsh4' },
                      { abandonedRooms: 12, _id: 'sLYp3ry7CRizaP3rJ' },
                      { abandonedRooms: 12, _id: 'BiqbQav59HD2LzXEY' },
                      { abandonedRooms: 6, _id: 'CAJioQNAvLnYWTy8i' },
                    ],
                    count: 7,
                    offset: 0,
                    total: 7,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Departments'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/departments/percentage-abandoned-chats',
    describeRoute({
      summary: 'Get Percentage of Abandoned Chats',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the percentage of abandoned chats per department. Permission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-departments-percentage-abandoned-chats',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    departments: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          percentageOfAbandonedChats: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    departments: [
                      { _id: '64cf6c6feb07a913d946f34d', percentageOfAbandonedChats: 0 },
                      { _id: '649230d479f5c6e276cf4a12', percentageOfAbandonedChats: 0 },
                      { _id: '64181a0728384134ed600dcc', percentageOfAbandonedChats: 11 },
                    ],
                    count: 3,
                    offset: 0,
                    total: 3,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Departments'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/departments/archived',
    describeRoute({
      summary: 'Get Archived Departments',
      tags: ['Omnichannel Departments'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    departments: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          enabled: Schema.optionalKey(Schema.Boolean),
                          showOnRegistration: Schema.optionalKey(Schema.Boolean),
                          name: Schema.optionalKey(Schema.String),
                          email: Schema.optionalKey(Schema.String),
                          showOnOfflineForm: Schema.optionalKey(Schema.Boolean),
                          type: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          abandonedRoomsCloseCustomMessage: Schema.optionalKey(Schema.String),
                          allowReceiveForwardOffline: Schema.optionalKey(Schema.Boolean),
                          chatClosingTags: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          departmentsAllowedToForward: Schema.optionalKey(
                            Schema.Array(Schema.Struct({})),
                          ),
                          description: Schema.optionalKey(Schema.String),
                          fallbackForwardDepartment: Schema.optionalKey(Schema.String),
                          offlineMessageChannelName: Schema.optionalKey(Schema.String),
                          requestTagBeforeClosingChat: Schema.optionalKey(Schema.Boolean),
                          waitingQueueMessage: Schema.optionalKey(Schema.String),
                          numAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          ancestors: Schema.optionalKey(Schema.Array(Schema.String)),
                          parentId: Schema.optionalKey(Schema.String),
                          archived: Schema.optionalKey(Schema.Boolean),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    departments: [
                      {
                        _id: '66fa9f5d6ea9eba859b650b6',
                        enabled: false,
                        showOnRegistration: true,
                        name: 'gfyh88',
                        email: 'john@doe.com',
                        showOnOfflineForm: true,
                        type: 'd',
                        _updatedAt: '2025-03-28T11:17:22.654Z',
                        abandonedRoomsCloseCustomMessage: '',
                        allowReceiveForwardOffline: true,
                        chatClosingTags: [],
                        departmentsAllowedToForward: [],
                        description: '',
                        fallbackForwardDepartment: '',
                        offlineMessageChannelName: '',
                        requestTagBeforeClosingChat: false,
                        waitingQueueMessage: '',
                        numAgents: 0,
                        ancestors: ['67b84af9382738a951e6f3b8'],
                        parentId: '67b84af9382738a951e6f3b8',
                        archived: true,
                      },
                      {
                        _id: '66a7680360ab9acca6a57fad',
                        enabled: false,
                        name: 'test-dept',
                        description: '',
                        showOnRegistration: false,
                        showOnOfflineForm: false,
                        requestTagBeforeClosingChat: false,
                        email: 'test-dept@example.com',
                        chatClosingTags: [],
                        offlineMessageChannelName: '',
                        abandonedRoomsCloseCustomMessage: '',
                        waitingQueueMessage: '',
                        departmentsAllowedToForward: [],
                        fallbackForwardDepartment: '',
                        allowReceiveForwardOffline: false,
                        type: 'd',
                        _updatedAt: '2025-04-02T11:28:31.651Z',
                        numAgents: 0,
                        archived: true,
                      },
                    ],
                    count: 2,
                    offset: 0,
                    total: 2,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-livechat-departments-archived',
      description:
        'Get the list of archived departments in the workspace. Any of the following permissions is required: \n * `view-livechat-departments`\n * `view-l-room`',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department/:_id/archive',
    describeRoute({
      summary: 'Archive a Department',
      tags: ['Omnichannel Departments'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Department Not Found': {
                  value: { success: false, error: 'department-not-found' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      operationId: 'post-api-v1-livechat-department-archive-_id',
      description:
        "Use this endpoint to archive a department. If a department is no longer needed but you want to retain it for future use, you can archive it.\n\nArchiving a department also disables it and removes it from the list of departments. To view archived departments, use the <a href='https://developer.rocket.chat/apidocs/get-archived-departments' target='_blank'>Get Archived Departments</a> endpoint.\n\nPermission required: `manage-livechat-departments`",
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.String.annotate({ jsonSchemaExamples: ['693fc4b0ddfe6ceaf280f7f6'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/department/:_id/unarchive',
    describeRoute({
      summary: 'Unarchive a Department',
      tags: ['Omnichannel Departments'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Department Not Found': {
                  value: {
                    success: false,
                    error: '[department-not-found]',
                    errorType: 'department-not-found',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      operationId: 'post-api-v1-livechat-department-unarchive-_id',
      description:
        "Use this endpoint to unarchive a department. The department returns to the list of departments, but it stays disabled because archiving a department also disables it. To enable the department again, use the <a href='https://developer.rocket.chat/apidocs/update-department' target='_blank'>Update Department</a> endpoint and set `enabled` to `true`.\n\nPermission required: `manage-livechat-departments`",
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.String.annotate({ jsonSchemaExamples: ['693fc4b0ddfe6ceaf280f7f6'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/department/isDepartmentCreationAvailable',
    describeRoute({
      summary: 'Check Department Creation',
      tags: ['Omnichannel Departments'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    isDepartmentCreationAvailable: Schema.optionalKey(Schema.Boolean),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': { value: { isDepartmentCreationAvailable: true, success: true } },
                'If a department already exists in Community workspaces': {
                  value: { isDepartmentCreationAvailable: false, success: true },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-livechat-department-isDepartmentCreationAvailable',
      description:
        'Use this endpoint to check whether departments can be created on the workspace. Workspaces on the Premium plans have no limit to the number of departments that can be created. On Community workspaces, only one department can be created.\n\nAny of the following permissions is required:\n * `view-livechat-departments`\n * `manage-livechat-departments`',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom-fields.save',
    describeRoute({
      summary: 'Create Omnichannel Custom Field',
      tags: ['Omnichannel Custom Fields'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    customField: Schema.optionalKey(
                      Schema.Struct({
                        label: Schema.optionalKey(Schema.String),
                        scope: Schema.optionalKey(Schema.String),
                        visibility: Schema.optionalKey(Schema.String),
                        type: Schema.optionalKey(Schema.String),
                        searchable: Schema.optionalKey(Schema.Boolean),
                        regexp: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                        defaultValue: Schema.optionalKey(Schema.String),
                        options: Schema.optionalKey(Schema.String),
                        public: Schema.optionalKey(Schema.Boolean),
                        _updatedAt: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    customField: {
                      label: 'address11',
                      scope: 'visitor',
                      visibility: 'hidden',
                      type: 'input',
                      searchable: true,
                      regexp: '',
                      required: false,
                      defaultValue: '',
                      options: '',
                      public: true,
                      _updatedAt: '2025-10-06T06:52:40.102Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    success: false,
                    error: 'User does not have the permissions required for this action',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'post-api-v1-livechat-custom-fields.save',
      description:
        "Create a new Omnichannel custom field or update an existing custom field. You can refer to the <a href='https://docs.rocket.chat/docs/omnichannel-custom-fields' target='_blank'>Omnichannel Custom Fields</a> user guide for details.\n\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|7.11.0            | Added       |",
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customFieldId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If you want to update an existing custom field, enter the `field` value.',
              jsonSchemaExamples: ['address'],
            }),
          ),
          customFieldData: Schema.Struct({
            field: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Enter a value for the field.',
                jsonSchemaExamples: ['address'],
              }),
            ),
            label: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Enter a label for the field.',
                jsonSchemaExamples: ['address-line'],
              }),
            ),
            visibility: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The only options are `hidden` or `visible`. When visible, the custom field is displayed in the contact or room info for agents.',
              }),
            ),
            scope: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Set the scope of the custom field. The options are: `visitor` and `room`.\r\nRefer to the user guide for details.',
                jsonSchemaExamples: ['visitor'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Set the input type of this field. The options are: `input` and `select`.',
                jsonSchemaExamples: ['input'],
              }),
            ),
            searchable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set whether or not searching in the Omnichannel Contact Center can be done with the custom field.',
              }),
            ),
            regexp: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Validate the values entered for the custom field using regular expressions. For example, [a-z]. This means that the custom field only accepts lowercase letters. Any other characters will display an error message.',
                jsonSchemaExamples: ['[a-z]'],
              }),
            ),
            required: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Set whether or not this field should be mandatory.',
              }),
            ),
            defaultValue: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Enter a default value for the field.',
                jsonSchemaExamples: ['default'],
              }),
            ),
            options: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'If the field `type` is `select`, enter the options that users can select. The values must be comma-separated.',
                jsonSchemaExamples: ['optionA, optionB'],
              }),
            ),
            public: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If enabled, the custom field will be displayed in external applications, such as Livechat.',
              }),
            ),
          }).annotate({ description: 'In this object, provide the custom field data.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom.field',
    describeRoute({
      summary: 'Send Custom Field Value',
      description:
        'Send the value for a custom field.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0            | Added       |',
      operationId: 'post-api-v1-livechat-custom.field',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    field: Schema.optionalKey(
                      Schema.Struct({
                        key: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                        overwrite: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    field: { key: 'address', value: 'Rocket.Chat Avenue', overwrite: true },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'token' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: "must have required property 'key' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
      },
      tags: ['Omnichannel Custom Fields'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({ description: 'The visitor token.' }),
          key: Schema.String.annotate({ description: 'The custom field.' }),
          value: Schema.String.annotate({
            description: 'The value you want to set for the custom field.',
          }),
          overwrite: Schema.Boolean.annotate({
            description: 'Overwrite the value of the custom field.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom.fields',
    describeRoute({
      summary: 'Send Array of Custom Field Values',
      description:
        'Send an array of values for different custom fields.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0            | Added       |',
      operationId: 'post-api-v1-livechat-custom.fields',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    fields: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          Key: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                          overwrite: Schema.optionalKey(Schema.Boolean),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    fields: [{ Key: 'address', value: 'Rocket.Chat Avenue', overwrite: true }],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'token' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: "must have required property 'key' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
      },
      tags: ['Omnichannel Custom Fields'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({ description: 'The visitor token.' }),
          customFields: Schema.Array(
            Schema.Struct({
              key: Schema.String.annotate({ description: 'The custom field.' }),
              value: Schema.String.annotate({
                description: 'The value you want to set for the custom field.',
              }),
              overwrite: Schema.Boolean.annotate({
                description: 'Overwrite the value of the custom field.',
              }),
            }),
          ).annotate({
            description: 'The object in which you must enter the custom field information.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/custom-fields',
    describeRoute({
      summary: 'Get Omnichannel Custom Fields',
      description:
        'Get a list of the Omnichannel custom fields.\nPermission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added       |',
      operationId: 'get-api-v1-livechat-custom-fields',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    customFields: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          label: Schema.optionalKey(Schema.String),
                          scope: Schema.optionalKey(Schema.String),
                          visibility: Schema.optionalKey(Schema.String),
                          regexp: Schema.optionalKey(Schema.String),
                          searchable: Schema.optionalKey(Schema.Boolean),
                          type: Schema.optionalKey(Schema.String),
                          required: Schema.optionalKey(Schema.Boolean),
                          defaultValue: Schema.optionalKey(Schema.String),
                          options: Schema.optionalKey(Schema.String),
                          public: Schema.optionalKey(Schema.Boolean),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          id: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    customFields: [
                      {
                        _id: 'address',
                        label: 'address',
                        scope: 'visitor',
                        visibility: 'visible',
                        regexp: '',
                        searchable: true,
                        type: 'input',
                        required: false,
                        defaultValue: '',
                        options: '',
                        public: true,
                        _updatedAt: '2023-10-30T13:43:09.408Z',
                        id: 'address',
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Custom Fields'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
          text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/custom-fields/:_id',
    describeRoute({
      summary: 'Get Custom Field Information',
      description:
        'Get details about a specific custom field.\nPermission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0             | Added       |',
      operationId: 'get-api-v1-livechat-custom-fields-_id',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    customField: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        label: Schema.optionalKey(Schema.String),
                        scope: Schema.optionalKey(Schema.String),
                        visibility: Schema.optionalKey(Schema.String),
                        regexp: Schema.optionalKey(Schema.String),
                        searchable: Schema.optionalKey(Schema.Boolean),
                        type: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                        defaultValue: Schema.optionalKey(Schema.String),
                        options: Schema.optionalKey(Schema.String),
                        public: Schema.optionalKey(Schema.Boolean),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        id: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    customField: {
                      _id: 'address',
                      label: 'address',
                      scope: 'visitor',
                      visibility: 'visible',
                      regexp: '',
                      searchable: true,
                      type: 'input',
                      required: false,
                      defaultValue: '',
                      options: '',
                      public: true,
                      _updatedAt: '2023-10-30T13:43:09.408Z',
                      id: 'address',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Custom Fields'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/custom-fields.delete',
    describeRoute({
      summary: 'Delete Omnichannel Custom Field',
      tags: ['Omnichannel Custom Fields'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    errorType: Schema.optionalKey(Schema.String),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    errorType: 'error-invalid-params',
                    error: "must have required property 'customFieldId'",
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: 'User does not have the permissions required for this action',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'post-api-v1-livechat-custom-fields.delete',
      description:
        'Delete an Omnichannel custom field entry. Permission required: `view-livechat-manager`. (On the workspace UI, go to **Manage** > **Workspace** > **Permissions**. Search for the `View Omnichannel Manager` permission. By default, livechat managers and agents have this permission.)\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|7.11.0            | Added       |',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customFieldId: Schema.String.annotate({
            description: 'Enter the custom field name that you want to delete.',
            jsonSchemaExamples: ['class'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/page.visited',
    describeRoute({
      tags: ['Livechat Page Visited'],
      summary: 'Send Visitor Navigation History',
      description: 'Retrieves the pages your visitor navigated on your website.',
      operationId: 'post-api-v1-livechat-page.visited',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    page: Schema.optionalKey(
                      Schema.Struct({
                        msg: Schema.optionalKey(Schema.String),
                        navigation: Schema.optionalKey(
                          Schema.Struct({
                            page: Schema.optionalKey(
                              Schema.Struct({
                                change: Schema.optionalKey(Schema.String),
                                title: Schema.optionalKey(Schema.String),
                                location: Schema.optionalKey(
                                  Schema.Struct({ href: Schema.optionalKey(Schema.String) }),
                                ),
                              }),
                            ),
                            token: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    page: {
                      msg: ' - file:///C:/Users/xyz/livechat/helloWorld.html',
                      navigation: {
                        page: {
                          change: 'url',
                          title: '',
                          location: { href: 'file:///C:/Users/xyz/livechat/helloWorld.html' },
                        },
                        token: '38cc8c765bf77e943f6e4319c5891f6c40d8538ce83473c8987562ea1d762d04',
                      },
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'token' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: "must have required property 'pageInfo' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({ description: 'Enter the visitor token.' }),
          rid: Schema.optionalKey(Schema.String.annotate({ description: 'Enter the room ID.' })),
          pageInfo: Schema.Struct({
            change: Schema.String,
            title: Schema.String,
            location: Schema.Struct({ href: Schema.String }),
          }).annotate({ description: 'Enter the page information' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/transcript',
    describeRoute({
      tags: ['Omnichannel Transcript'],
      summary: 'Request Omnichannel Transcript',
      description:
        'The endpoint is used by visitors to request a transcript of their chat to be sent to their email once the conversation ends. The room must be closed before you can send a transcript.\n\nYou can also request transcripts for older conversations given that you know the older token and room ID.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0             | Added       |',
      operationId: 'post-api-v1-livechat-transcript',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: { message: 'Livechat transcript sent', success: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'rid' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: "must have required property 'token' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.String.annotate({ description: 'The room ID.' }),
          token: Schema.String.annotate({ description: 'The visitor token.' }),
          email: Schema.String.annotate({
            description: "The visitor's email ID where the transcript should be sent.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/transcript/:rid',
    describeRoute({
      tags: ['Omnichannel Transcript'],
      summary: 'Send Omnichannel Transcript',
      description:
        'This endpoint is used by agents and managers to schedule an email transcript to be sent once the chat is closed.\nPermission required: `send-omnichannel-chat-transcript`\nThe room must be opened.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0            | Added       |',
      operationId: 'post-api-v1-livechat-transcript-:rid',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'email' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: "must have required property 'subject' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({
            description: 'The email address where the transcript should be sent.',
          }),
          subject: Schema.String.annotate({ description: 'The subject of the email.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/transcript/:rid',
    describeRoute({
      tags: ['Omnichannel Transcript'],
      summary: 'Delete Omnichannel Transcript',
      description:
        "This endpoint is used to cancel any transcript requests for an open room, meaning that the chat transcript won't be sent after the chat is closed. You can not use Send Omnichannel Transcript endpoint twice at a time. You must delete the previous request with this endpoint before requesting again.\nPermission required: `send-omnichannel-chat-transcript`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0            | Added       |",
      operationId: 'delete-api-v1-livechat-transcript-rid',
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/:rid/request-transcript',
    describeRoute({
      summary: 'Request PDF Transcript',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\n<a href="https://docs.rocket.chat/docs/omnichannel-conversations#conversation-transcript" target="_blank">Request a PDF transcript</a> for an Omnichannel conversation. The conversation must be closed before it can be exported.\n\nPermission required: `request-pdf-transcript`.\nOmnichannel <a href="https://docs.rocket.chat/docs/managers" target="_blank">managers</a> and <a href="https://docs.rocket.chat/docs/agents" target="_blank">agents</a> have this permission by default.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.0.0            | Added       |',
      operationId: 'post-api-v1-omnichannel-rid-request-transcript',
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Transcript'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/agents/:agentId/departments',
    describeRoute({
      tags: ['Omnichannel Agent Stats'],
      summary: 'Get Agent Departments',
      description:
        'Returns the departments associated with an agent.\nPermission required: `view-l-room`',
      operationId: 'get-api-v1-livechat-agents-agentId-departments',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    departments: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          agentId: Schema.optionalKey(Schema.String),
                          departmentId: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          departmentEnabled: Schema.optionalKey(Schema.Boolean),
                          order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          username: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    departments: [
                      {
                        _id: 'R34ZLL6wxDuk4S29G',
                        agentId: 'XycfA5CetCPuEjqxw',
                        departmentId: 'CAJioQNAvLnYWTy8i',
                        _updatedAt: '2021-06-29T16:09:12.897Z',
                        count: 0,
                        departmentEnabled: true,
                        order: 0,
                        username: 'kim.baek',
                      },
                      {
                        _id: '4TnnwbRsBY2upkzjp',
                        agentId: 'XycfA5CetCPuEjqxw',
                        departmentId: 'GgYvrkAF63aeQmsh4',
                        _updatedAt: '2021-06-29T16:09:12.918Z',
                        count: 0,
                        departmentEnabled: true,
                        order: 0,
                        username: 'kim.baek',
                      },
                      {
                        _id: 'wJTwJsAxRcZ8nc9sB',
                        agentId: 'XycfA5CetCPuEjqxw',
                        departmentId: 'Yi87Ju7eTHiZQ7CJt',
                        _updatedAt: '2021-06-29T16:09:12.937Z',
                        count: 0,
                        departmentEnabled: false,
                        order: 0,
                        username: 'kim.baek',
                      },
                      {
                        _id: 'ccjbvLEREZ6vwjBFk',
                        agentId: 'XycfA5CetCPuEjqxw',
                        departmentId: 'sLYp3ry7CRizaP3rJ',
                        _updatedAt: '2021-06-29T16:09:12.956Z',
                        count: 0,
                        departmentEnabled: false,
                        order: 0,
                        username: 'kim.baek',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ agentId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agents/average-service-time',
    describeRoute({
      tags: ['Omnichannel Agent Stats'],
      summary: 'Get Agent Average Service Time',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the average service time (in seconds) for each agent.\nPermission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-agents-average-service-time',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    agents: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          username: Schema.optionalKey(Schema.String),
                          averageServiceTimeInSeconds: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    agents: [
                      {
                        _id: 'rbAXPnMktTFbNpwtJ',
                        username: 'kim.jane',
                        averageServiceTimeInSeconds: 1106183,
                      },
                      {
                        _id: 'CkCPNcvsvCDfmWLqC',
                        username: 'byu.baek',
                        averageServiceTimeInSeconds: 2059,
                      },
                      {
                        _id: 'CkCPNcvsvCDfmWLqC',
                        username: 'doe.john',
                        averageServiceTimeInSeconds: 83303,
                      },
                    ],
                    count: 3,
                    offset: 0,
                    total: 3,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          count: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agents/total-service-time',
    describeRoute({
      tags: ['Omnichannel Agent Stats'],
      summary: 'Get Agent Total Service Time',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGives the total service time sorted by agent.\nPermission required: `view-livechat-manager`\n\n**Service time** means how long time the agent is online and available. It does not mean how long time the agent was busy answering chats.',
      operationId: 'get-api-v1-livechat-analytics-agents-total-service-time',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    agents: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          chats: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          _id: Schema.optionalKey(Schema.String),
                          username: Schema.optionalKey(Schema.String),
                          serviceTimeDuration: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    agents: [
                      {
                        chats: 3,
                        _id: 'rbAXPnMktTFbNpwtJ',
                        username: 'kim.baeko',
                        serviceTimeDuration: 331,
                      },
                      {
                        chats: 4,
                        _id: 'CkCPNcvsvCDfmWLqC',
                        username: 'han.jun',
                        serviceTimeDuration: 823,
                      },
                      {
                        chats: 4,
                        _id: 'CkCPNcvsvCDfmWLqC',
                        username: 'doe.john',
                        serviceTimeDuration: 333,
                      },
                    ],
                    count: 3,
                    offset: 0,
                    total: 3,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/agents/available-for-service-history',
    describeRoute({
      tags: ['Omnichannel Agent Stats'],
      summary: 'Get History of Agents Available for Service',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nReturn the list of agents and their available time for the provided time frame.\nPermission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-agents-available-for-service-history',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    agents: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          serviceHistory: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                startedAt: Schema.optionalKey(Schema.String),
                                stoppedAt: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          ),
                          availableTimeInSeconds: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          username: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    agents: [
                      {
                        serviceHistory: [
                          {
                            startedAt: '2021-11-24T08:35:49.058Z',
                            stoppedAt: '2021-11-24T08:41:32.721Z',
                          },
                          {
                            startedAt: '2021-11-24T08:51:15.623Z',
                            stoppedAt: '2021-11-24T08:53:59.707Z',
                          },
                          {
                            startedAt: '2021-11-24T08:55:45.128Z',
                            stoppedAt: '2021-11-24T08:55:45.214Z',
                          },
                          {
                            startedAt: '2021-11-24T16:56:35.486Z',
                            stoppedAt: '2021-11-24T17:05:56.611Z',
                          },
                          {
                            startedAt: '2021-11-24T17:20:26.066Z',
                            stoppedAt: '2021-11-24T18:29:59.000Z',
                          },
                        ],
                        availableTimeInSeconds: 2115334,
                        username: 'doe.john',
                      },
                      {
                        serviceHistory: [
                          {
                            startedAt: '2022-02-06T09:45:26.476Z',
                            stoppedAt: '2022-02-06T09:45:27.499Z',
                          },
                          {
                            startedAt: '2022-02-06T09:45:28.083Z',
                            stoppedAt: '2022-02-06T09:45:28.663Z',
                          },
                          {
                            startedAt: '2022-02-06T09:45:29.117Z',
                            stoppedAt: '2022-02-06T09:45:29.672Z',
                          },
                          {
                            startedAt: '2022-02-06T09:45:30.129Z',
                            stoppedAt: '2022-02-06T09:45:30.534Z',
                          },
                          {
                            startedAt: '2022-02-06T09:45:30.923Z',
                            stoppedAt: '2022-02-06T09:45:31.714Z',
                          },
                          {
                            startedAt: '2022-02-06T09:45:39.037Z',
                            stoppedAt: '2022-02-06T09:45:41.680Z',
                          },
                        ],
                        availableTimeInSeconds: 7586,
                        username: 'white.chris',
                      },
                      {
                        serviceHistory: [
                          {
                            startedAt: '2021-12-27T13:25:44.459Z',
                            stoppedAt: '2021-12-27T13:27:11.208Z',
                          },
                        ],
                        availableTimeInSeconds: 1508,
                        username: 'max.yui',
                      },
                    ],
                    count: 3,
                    offset: 0,
                    total: 3,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          fullReport: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/appearance',
    describeRoute({
      tags: ['Livechat Appearance'],
      summary: 'Get Livechat Appearance',
      description:
        'Get the settings about the widget appearance.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0             | Added       |',
      operationId: 'get-api-v1-livechat-appearance',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    appearance: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          type: Schema.optionalKey(Schema.String),
                          group: Schema.optionalKey(Schema.String),
                          public: Schema.optionalKey(Schema.Boolean),
                          i18nLabel: Schema.optionalKey(Schema.String),
                          packageValue: Schema.optionalKey(Schema.Boolean),
                          valueSource: Schema.optionalKey(Schema.String),
                          hidden: Schema.optionalKey(Schema.Boolean),
                          blocked: Schema.optionalKey(Schema.Boolean),
                          sorter: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          i18nDescription: Schema.optionalKey(Schema.String),
                          autocomplete: Schema.optionalKey(Schema.Boolean),
                          ts: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          createdAt: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.Boolean),
                          secret: Schema.optionalKey(Schema.Boolean),
                          section: Schema.optionalKey(Schema.String),
                          enterprise: Schema.optionalKey(Schema.Boolean),
                          requiredOnWizard: Schema.optionalKey(Schema.Boolean),
                          env: Schema.optionalKey(Schema.Boolean),
                          enableQuery: Schema.optionalKey(Schema.String),
                          editor: Schema.optionalKey(Schema.String),
                          packageEditor: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    appearance: [
                      {
                        _id: 'Livechat_conversation_finished_message',
                        type: 'string',
                        group: 'Omnichannel',
                        public: true,
                        i18nLabel: 'Conversation_finished_message',
                        packageValue: '',
                        valueSource: 'packageValue',
                        hidden: false,
                        blocked: false,
                        sorter: 16,
                        i18nDescription: 'Livechat_conversation_finished_message_Description',
                        autocomplete: true,
                        ts: '2021-12-03T16:21:59.851Z',
                        _updatedAt: '2021-12-03T16:21:59.851Z',
                        createdAt: '2021-12-03T16:21:59.851Z',
                        value: 'CLOSE!!!',
                        secret: false,
                        section: 'Livechat',
                        enterprise: false,
                        requiredOnWizard: false,
                        env: false,
                        enableQuery: '{"_id":"Livechat_enabled","value":true}',
                      },
                      {
                        _id: 'Livechat_conversation_finished_text',
                        _updatedAt: '2023-02-06T17:25:35.940Z',
                        autocomplete: true,
                        blocked: false,
                        createdAt: '2021-12-03T16:21:59.861Z',
                        group: 'Omnichannel',
                        hidden: false,
                        i18nDescription: 'Livechat_conversation_finished_text_Description',
                        i18nLabel: 'Conversation_finished_text',
                        multiline: true,
                        packageValue: '',
                        public: true,
                        secret: false,
                        sorter: 17,
                        ts: '2021-12-03T16:21:59.861Z',
                        type: 'string',
                        value: 'BYE!!!',
                        valueSource: 'packageValue',
                        section: 'Livechat',
                        enterprise: false,
                        requiredOnWizard: false,
                        env: false,
                        enableQuery: '{"_id":"Livechat_enabled","value":true}',
                      },
                      {
                        _id: 'Livechat_display_offline_form',
                        type: 'boolean',
                        group: 'Omnichannel',
                        public: true,
                        section: 'Livechat',
                        i18nLabel: 'Display_offline_form',
                        packageValue: true,
                        valueSource: 'packageValue',
                        hidden: false,
                        blocked: false,
                        sorter: 4,
                        i18nDescription: 'Livechat_display_offline_form_Description',
                        ts: '2021-10-27T22:25:42.892Z',
                        _updatedAt: '2021-10-27T22:25:42.892Z',
                        createdAt: '2021-10-27T22:25:42.892Z',
                        value: true,
                        autocomplete: true,
                        secret: false,
                        enterprise: false,
                        requiredOnWizard: false,
                        env: false,
                        enableQuery: '{"_id":"Livechat_enabled","value":true}',
                      },
                      {
                        _id: 'Livechat_email_field_registration_form',
                        type: 'boolean',
                        group: 'Omnichannel',
                        public: true,
                        i18nLabel: 'Show_email_field',
                        packageValue: true,
                        valueSource: 'packageValue',
                        hidden: false,
                        blocked: false,
                        sorter: 20,
                        i18nDescription: 'Livechat_email_field_registration_form_Description',
                        autocomplete: true,
                        ts: '2021-12-03T16:21:59.926Z',
                        _updatedAt: '2021-12-03T16:21:59.926Z',
                        createdAt: '2021-12-03T16:21:59.926Z',
                        value: true,
                        secret: false,
                        section: 'Livechat',
                        enterprise: false,
                        requiredOnWizard: false,
                        env: false,
                        enableQuery: '{"_id":"Livechat_enabled","value":true}',
                      },
                      {
                        _id: 'Livechat_show_agent_info',
                        _updatedAt: '2023-08-10T13:27:26.422Z',
                        autocomplete: true,
                        blocked: false,
                        createdAt: '2021-12-03T16:21:59.833Z',
                        group: 'Omnichannel',
                        hidden: false,
                        i18nDescription: 'Livechat_show_agent_info_Description',
                        i18nLabel: 'Show_agent_info',
                        packageValue: true,
                        public: true,
                        secret: false,
                        sorter: 14,
                        ts: '2021-12-03T16:21:59.833Z',
                        type: 'boolean',
                        value: false,
                        valueSource: 'packageValue',
                        section: 'Livechat',
                        enterprise: false,
                        requiredOnWizard: false,
                        env: false,
                        enableQuery: '{"_id":"Livechat_enabled","value":true}',
                      },
                      {
                        _id: 'Livechat_title',
                        type: 'string',
                        group: 'Omnichannel',
                        public: true,
                        packageValue: 'Rocket.Chat',
                        valueSource: 'packageValue',
                        hidden: false,
                        blocked: false,
                        sorter: 0,
                        i18nLabel: 'Livechat_title',
                        i18nDescription: 'Livechat_title_Description',
                        ts: '2021-10-27T22:25:42.874Z',
                        _updatedAt: '2023-09-01T17:17:39.628Z',
                        createdAt: '2021-10-27T22:25:42.874Z',
                        value: 'Hello',
                        autocomplete: true,
                        secret: false,
                        section: 'Livechat',
                        enterprise: false,
                        requiredOnWizard: false,
                        env: false,
                        enableQuery: '{"_id":"Livechat_enabled","value":true}',
                      },
                      {
                        _id: 'Livechat_title_color',
                        type: 'color',
                        group: 'Omnichannel',
                        public: true,
                        packageValue: '#C1272D',
                        valueSource: 'packageValue',
                        hidden: false,
                        blocked: false,
                        sorter: 1,
                        i18nLabel: 'Livechat_title_color',
                        i18nDescription: 'Livechat_title_color_Description',
                        ts: '2021-10-27T22:25:42.882Z',
                        _updatedAt: '2023-03-30T12:19:01.124Z',
                        createdAt: '2021-10-27T22:25:42.882Z',
                        value: '#b427be',
                        autocomplete: true,
                        editor: 'color',
                        secret: false,
                        section: 'Livechat',
                        enterprise: false,
                        requiredOnWizard: false,
                        env: false,
                        packageEditor: 'color',
                        enableQuery: '{"_id":"Livechat_enabled","value":true}',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/appearance',
    describeRoute({
      tags: ['Livechat Appearance'],
      summary: 'Set Livechat Appearance',
      description:
        'Update the <a href="https://docs.rocket.chat/docs/livechat-widget-appearance" target="_blank">livechat widget appearance</a> settings.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0           | Added       |',
      operationId: 'post-api-v1-livechat-appearance',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: 'must be array [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': { value: { success: false, error: 'invalid-setting' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Struct({ _id: Schema.String, value: Schema.Boolean })),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/business-hours',
    describeRoute({
      tags: ['Omnichannel Business Hours'],
      summary: 'Get Business Hours',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nRetrieves all the <a href=\'https://docs.rocket.chat/docs/business-hours\' target=\'_blank\'>business hours</a> attached to a workspace.\nPermission required: `view-livechat-business-hours`',
      operationId: 'get-api-v1-livechat-business-hours',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    businessHours: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          active: Schema.optionalKey(Schema.Boolean),
                          type: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          workHours: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                day: Schema.optionalKey(Schema.String),
                                start: Schema.optionalKey(
                                  Schema.Struct({
                                    time: Schema.optionalKey(Schema.String),
                                    utc: Schema.optionalKey(
                                      Schema.Struct({
                                        dayOfWeek: Schema.optionalKey(Schema.String),
                                        time: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                    cron: Schema.optionalKey(
                                      Schema.Struct({
                                        dayOfWeek: Schema.optionalKey(Schema.String),
                                        time: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                  }),
                                ),
                                finish: Schema.optionalKey(
                                  Schema.Struct({
                                    time: Schema.optionalKey(Schema.String),
                                    utc: Schema.optionalKey(
                                      Schema.Struct({
                                        dayOfWeek: Schema.optionalKey(Schema.String),
                                        time: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                    cron: Schema.optionalKey(
                                      Schema.Struct({
                                        dayOfWeek: Schema.optionalKey(Schema.String),
                                        time: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                  }),
                                ),
                                open: Schema.optionalKey(Schema.Boolean),
                              }),
                            ),
                          ),
                          timezone: Schema.optionalKey(
                            Schema.Struct({
                              name: Schema.optionalKey(Schema.String),
                              utc: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          departmentsToApplyBusinessHour: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    businessHours: [
                      {
                        _id: '5eeed2c5ffea9759d3a0e5ac',
                        name: '',
                        active: true,
                        type: 'default',
                        ts: '2020-06-21T03:24:02.252Z',
                        workHours: [
                          {
                            day: 'Monday',
                            start: {
                              time: '08:00',
                              utc: { dayOfWeek: 'Monday', time: '08:00' },
                              cron: { dayOfWeek: 'Monday', time: '08:00' },
                            },
                            finish: {
                              time: '21:06',
                              utc: { dayOfWeek: 'Monday', time: '21:06' },
                              cron: { dayOfWeek: 'Monday', time: '21:06' },
                            },
                            open: true,
                          },
                          {
                            day: 'Tuesday',
                            start: {
                              time: '08:00',
                              utc: { dayOfWeek: 'Tuesday', time: '08:00' },
                              cron: { dayOfWeek: 'Tuesday', time: '08:00' },
                            },
                            finish: {
                              time: '10:00',
                              utc: { dayOfWeek: 'Tuesday', time: '10:00' },
                              cron: { dayOfWeek: 'Tuesday', time: '10:00' },
                            },
                            open: true,
                          },
                          {
                            day: 'Wednesday',
                            start: {
                              time: '08:00',
                              utc: { dayOfWeek: 'Wednesday', time: '08:00' },
                              cron: { dayOfWeek: 'Wednesday', time: '08:00' },
                            },
                            finish: {
                              time: '21:00',
                              utc: { dayOfWeek: 'Wednesday', time: '21:00' },
                              cron: { dayOfWeek: 'Wednesday', time: '21:00' },
                            },
                            open: true,
                          },
                          {
                            day: 'Thursday',
                            start: {
                              time: '01:00',
                              utc: { dayOfWeek: 'Thursday', time: '01:00' },
                              cron: { dayOfWeek: 'Thursday', time: '01:00' },
                            },
                            finish: {
                              time: '23:00',
                              utc: { dayOfWeek: 'Thursday', time: '23:00' },
                              cron: { dayOfWeek: 'Thursday', time: '23:00' },
                            },
                            open: true,
                          },
                          {
                            day: 'Friday',
                            start: {
                              time: '10:00',
                              utc: { dayOfWeek: 'Friday', time: '10:00' },
                              cron: { dayOfWeek: 'Friday', time: '10:00' },
                            },
                            finish: {
                              time: '22:00',
                              utc: { dayOfWeek: 'Friday', time: '22:00' },
                              cron: { dayOfWeek: 'Friday', time: '22:00' },
                            },
                            open: true,
                          },
                          {
                            day: 'Saturday',
                            start: {
                              time: '08:00',
                              utc: { dayOfWeek: 'Saturday', time: '08:00' },
                              cron: { dayOfWeek: 'Saturday', time: '08:00' },
                            },
                            finish: {
                              time: '20:00',
                              utc: { dayOfWeek: 'Saturday', time: '20:00' },
                              cron: { dayOfWeek: 'Saturday', time: '20:00' },
                            },
                            open: false,
                          },
                          {
                            day: 'Sunday',
                            start: {
                              time: '08:00',
                              utc: { dayOfWeek: 'Sunday', time: '08:00' },
                              cron: { dayOfWeek: 'Sunday', time: '08:00' },
                            },
                            finish: {
                              time: '20:00',
                              utc: { dayOfWeek: 'Sunday', time: '20:00' },
                              cron: { dayOfWeek: 'Sunday', time: '20:00' },
                            },
                            open: false,
                          },
                        ],
                        timezone: { name: 'Africa/Abidjan', utc: '0' },
                        _updatedAt: '2022-12-05T17:12:11.585Z',
                        departmentsToApplyBusinessHour: '',
                      },
                      {
                        _id: '62b1f74aa98c5b539adc912c',
                        ts: '2022-06-21T16:52:26.386Z',
                        name: 'indian support time ',
                        workHours: [
                          {
                            day: 'Monday',
                            start: {
                              time: '10:00',
                              utc: { dayOfWeek: 'Monday', time: '04:30' },
                              cron: { dayOfWeek: 'Monday', time: '04:30' },
                            },
                            finish: {
                              time: '12:00',
                              utc: { dayOfWeek: 'Monday', time: '06:30' },
                              cron: { dayOfWeek: 'Monday', time: '06:30' },
                            },
                            open: true,
                          },
                          {
                            day: 'Tuesday',
                            start: {
                              time: '00:00',
                              utc: { dayOfWeek: 'Monday', time: '18:30' },
                              cron: { dayOfWeek: 'Monday', time: '18:30' },
                            },
                            finish: {
                              time: '23:00',
                              utc: { dayOfWeek: 'Tuesday', time: '17:30' },
                              cron: { dayOfWeek: 'Tuesday', time: '17:30' },
                            },
                            open: true,
                          },
                          {
                            day: 'Wednesday',
                            start: {
                              time: '08:00',
                              utc: { dayOfWeek: 'Wednesday', time: '02:30' },
                              cron: { dayOfWeek: 'Wednesday', time: '02:30' },
                            },
                            finish: {
                              time: '23:00',
                              utc: { dayOfWeek: 'Wednesday', time: '17:30' },
                              cron: { dayOfWeek: 'Wednesday', time: '17:30' },
                            },
                            open: true,
                          },
                          {
                            day: 'Thursday',
                            start: {
                              time: '10:00',
                              utc: { dayOfWeek: 'Thursday', time: '04:30' },
                              cron: { dayOfWeek: 'Thursday', time: '04:30' },
                            },
                            finish: {
                              time: '01:00',
                              utc: { dayOfWeek: 'Wednesday', time: '19:30' },
                              cron: { dayOfWeek: 'Wednesday', time: '19:30' },
                            },
                            open: true,
                          },
                          {
                            day: 'Friday',
                            start: {
                              time: '12:00',
                              utc: { dayOfWeek: 'Friday', time: '06:30' },
                              cron: { dayOfWeek: 'Friday', time: '06:30' },
                            },
                            finish: {
                              time: '23:50',
                              utc: { dayOfWeek: 'Friday', time: '18:20' },
                              cron: { dayOfWeek: 'Friday', time: '18:20' },
                            },
                            open: true,
                          },
                          {
                            day: 'Saturday',
                            start: {
                              time: '00:00',
                              utc: { dayOfWeek: 'Friday', time: '18:30' },
                              cron: { dayOfWeek: 'Friday', time: '18:30' },
                            },
                            finish: {
                              time: '00:00',
                              utc: { dayOfWeek: 'Friday', time: '18:30' },
                              cron: { dayOfWeek: 'Friday', time: '18:30' },
                            },
                            open: false,
                          },
                          {
                            day: 'Sunday',
                            start: {
                              time: '00:00',
                              utc: { dayOfWeek: 'Saturday', time: '18:30' },
                              cron: { dayOfWeek: 'Saturday', time: '18:30' },
                            },
                            finish: {
                              time: '00:00',
                              utc: { dayOfWeek: 'Saturday', time: '18:30' },
                              cron: { dayOfWeek: 'Saturday', time: '18:30' },
                            },
                            open: false,
                          },
                        ],
                        active: true,
                        type: 'custom',
                        timezone: { name: 'Asia/Kolkata', utc: '+05:30' },
                        _updatedAt: '2022-11-28T10:41:17.303Z',
                      },
                    ],
                    count: 2,
                    offset: 0,
                    total: 2,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/business-hour',
    describeRoute({
      tags: ['Omnichannel Business Hours'],
      summary: 'Get Default Business Hour',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nFetches the default business hours of a workspace.\nPermission required: `view-livechat-business-hours`',
      operationId: 'get-api-v1-livechat-business-hour',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    businessHour: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        active: Schema.optionalKey(Schema.Boolean),
                        type: Schema.optionalKey(Schema.String),
                        ts: Schema.optionalKey(Schema.String),
                        workHours: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              day: Schema.optionalKey(Schema.String),
                              start: Schema.optionalKey(
                                Schema.Struct({
                                  time: Schema.optionalKey(Schema.String),
                                  utc: Schema.optionalKey(
                                    Schema.Struct({
                                      dayOfWeek: Schema.optionalKey(Schema.String),
                                      time: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                  cron: Schema.optionalKey(
                                    Schema.Struct({
                                      dayOfWeek: Schema.optionalKey(Schema.String),
                                      time: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                }),
                              ),
                              finish: Schema.optionalKey(
                                Schema.Struct({
                                  time: Schema.optionalKey(Schema.String),
                                  utc: Schema.optionalKey(
                                    Schema.Struct({
                                      dayOfWeek: Schema.optionalKey(Schema.String),
                                      time: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                  cron: Schema.optionalKey(
                                    Schema.Struct({
                                      dayOfWeek: Schema.optionalKey(Schema.String),
                                      time: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                }),
                              ),
                              code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              open: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                        ),
                        timezone: Schema.optionalKey(
                          Schema.Struct({
                            name: Schema.optionalKey(Schema.String),
                            utc: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        _updatedAt: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    businessHour: {
                      _id: '62f14dd55026d9aac120c653',
                      name: '',
                      active: true,
                      type: 'default',
                      ts: '2022-08-08T17:54:29.441Z',
                      workHours: [
                        {
                          day: 'Monday',
                          start: {
                            time: '08:00',
                            utc: { dayOfWeek: 'Monday', time: '08:00' },
                            cron: { dayOfWeek: 'Monday', time: '08:00' },
                          },
                          finish: {
                            time: '20:00',
                            utc: { dayOfWeek: 'Monday', time: '20:00' },
                            cron: { dayOfWeek: 'Monday', time: '20:00' },
                          },
                          code: 1,
                          open: true,
                        },
                        {
                          day: 'Tuesday',
                          start: {
                            time: '08:00',
                            utc: { dayOfWeek: 'Tuesday', time: '08:00' },
                            cron: { dayOfWeek: 'Tuesday', time: '08:00' },
                          },
                          finish: {
                            time: '20:00',
                            utc: { dayOfWeek: 'Tuesday', time: '20:00' },
                            cron: { dayOfWeek: 'Tuesday', time: '20:00' },
                          },
                          code: 2,
                          open: true,
                        },
                        {
                          day: 'Wednesday',
                          start: {
                            time: '08:00',
                            utc: { dayOfWeek: 'Wednesday', time: '08:00' },
                            cron: { dayOfWeek: 'Wednesday', time: '08:00' },
                          },
                          finish: {
                            time: '20:00',
                            utc: { dayOfWeek: 'Wednesday', time: '20:00' },
                            cron: { dayOfWeek: 'Wednesday', time: '20:00' },
                          },
                          code: 3,
                          open: true,
                        },
                        {
                          day: 'Thursday',
                          start: {
                            time: '08:00',
                            utc: { dayOfWeek: 'Thursday', time: '08:00' },
                            cron: { dayOfWeek: 'Thursday', time: '08:00' },
                          },
                          finish: {
                            time: '20:00',
                            utc: { dayOfWeek: 'Thursday', time: '20:00' },
                            cron: { dayOfWeek: 'Thursday', time: '20:00' },
                          },
                          code: 4,
                          open: true,
                        },
                        {
                          day: 'Friday',
                          start: {
                            time: '08:00',
                            utc: { dayOfWeek: 'Friday', time: '08:00' },
                            cron: { dayOfWeek: 'Friday', time: '08:00' },
                          },
                          finish: {
                            time: '20:00',
                            utc: { dayOfWeek: 'Friday', time: '20:00' },
                            cron: { dayOfWeek: 'Friday', time: '20:00' },
                          },
                          code: 5,
                          open: true,
                        },
                        {
                          day: 'Saturday',
                          start: {
                            time: '08:00',
                            utc: { dayOfWeek: 'Saturday', time: '08:00' },
                            cron: { dayOfWeek: 'Saturday', time: '08:00' },
                          },
                          finish: {
                            time: '20:00',
                            utc: { dayOfWeek: 'Saturday', time: '20:00' },
                            cron: { dayOfWeek: 'Saturday', time: '20:00' },
                          },
                          code: 6,
                          open: false,
                        },
                        {
                          day: 'Sunday',
                          start: {
                            time: '08:00',
                            utc: { dayOfWeek: 'Sunday', time: '08:00' },
                            cron: { dayOfWeek: 'Sunday', time: '08:00' },
                          },
                          finish: {
                            time: '20:00',
                            utc: { dayOfWeek: 'Sunday', time: '20:00' },
                            cron: { dayOfWeek: 'Sunday', time: '20:00' },
                          },
                          code: 7,
                          open: false,
                        },
                      ],
                      timezone: { name: 'Africa/Abidjan', utc: '0' },
                      _updatedAt: '2023-01-02T18:30:31.632Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/business-hours.remove',
    describeRoute({
      summary: 'Remove Business Hour',
      tags: ['Omnichannel Business Hours'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    errorType: Schema.optionalKey(Schema.String),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    errorType: 'error-invalid-params',
                    error: "must have required property '_id'",
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-livechat-business-hours.remove',
      description: 'Remove an Omnichannel business hour. ',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.String.annotate({
            description: 'Enter the business hour ID that you want to delete.',
            jsonSchemaExamples: ['6953aca46ff48667974be88c'],
          }),
          type: Schema.String.annotate({
            description: 'Enter the type of the business hour. It can be `default` or `custom`.',
            jsonSchemaExamples: ['default'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/business-hours.save',
    describeRoute({
      summary: 'Create a Business Hour',
      tags: ['Omnichannel Business Hours'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    errorType: Schema.optionalKey(Schema.String),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    errorType: 'error-invalid-params',
                    error: "must have required property 'name'",
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-livechat-business-hours.save',
      description: 'Use this endpoint to create a new Omnichannel business hour.',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Enter a name for the business hour.',
            jsonSchemaExamples: ['Support Business Hour'],
          }),
          timezoneName: Schema.String.annotate({
            description:
              'Enter the timezone for the business hour. You can view the list of time zones from the Business Hours settings in the workspace.',
            jsonSchemaExamples: ['Asia/Bangkok'],
          }),
          daysOpen: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['["Monday", "Tuesday", "Wednesday"]'] }),
          ).annotate({
            description: 'Enter the days of the week that the business hour will apply to.',
          }),
          departmentsToApplyBusinessHour: Schema.String.annotate({
            description: 'Enter the department ID to which the business hour must be applied.',
            jsonSchemaExamples: ['68304887113ac52640bc1ca6'],
          }),
          active: Schema.Boolean.annotate({
            description:
              'Enter whether or not the business hour must be active as soon as it is created.',
          }),
          type: Schema.String.annotate({
            description: 'Enter the type of the business hour. It can be `default` or `custom`.',
          }),
          workHours: Schema.Array(
            Schema.Struct({
              day: Schema.String.annotate({
                description: 'Enter the day of the week.',
                jsonSchemaExamples: ['Monday'],
              }),
              start: Schema.String.annotate({
                description: 'Enter the start time of the business hour.',
                jsonSchemaExamples: ['08:00:00'],
              }),
              finish: Schema.String.annotate({
                description: 'Enter the end time of the business hour.',
                jsonSchemaExamples: ['16:00:00'],
              }),
              open: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
                description:
                  'Enter whether or not this work hour is active. If you set this as `false`, the work hour will not be included in the business hour.',
              }),
            }),
          ).annotate({
            description:
              'Enter the work hours for each open day. Make sure to include the day you have added to the `daysOpen` parameter. Otherwise, it will not be included in the business hour.',
          }),
          _id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Use this parameter to update an existing business hour.',
              jsonSchemaExamples: ['668c72e86dfe572b40b90e30'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversation-totalizers',
    describeRoute({
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Conversation Metrics',
      description:
        'Retrieves metrics about all conversations.\nPermission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-dashboards-conversation-totalizers',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    totalizers: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          title: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    totalizers: [
                      { title: 'Total_conversations', value: 20 },
                      { title: 'Open_conversations', value: 2 },
                      { title: 'On_Hold_conversations', value: 0 },
                      { title: 'Total_messages', value: 51 },
                      { title: 'Total_visitors', value: 5 },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/agents-productivity-totalizers',
    describeRoute({
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Agent Service Time Metrics',
      description: 'Permission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-dashboards-agents-productivity-totalizers',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    totalizers: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          title: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    totalizers: [
                      { title: 'Busiest_time', value: '9AM- 10AM' },
                      { title: 'Avg_of_available_service_time', value: '00:45:18' },
                      { title: 'Avg_of_service_time', value: '00:06:00' },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/chats-totalizers',
    describeRoute({
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Chat Metrics',
      description:
        'Retrieves information about the chats.\nPermission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-dashboards-chats-totalizers',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
              examples: {
                'Success Example': {
                  value: {
                    totalizers: [
                      { title: 'Total_abandoned_chats', value: 1 },
                      { title: 'Avg_of_abandoned_chats', value: '11%' },
                      { title: 'Avg_of_chat_duration_time', value: '01:24:56' },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/productivity-totalizers',
    describeRoute({
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Chat Metrics by Time',
      description:
        'Retrieves the average time for Livechat conversations.\nPermission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-dashboards-productivity-totalizers',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    totalizers: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          title: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    totalizers: [
                      { title: 'Avg_response_time', value: '00:00:00' },
                      { title: 'Avg_first_response_time', value: '00:00:00' },
                      { title: 'Avg_reaction_time', value: '00:00:00' },
                      { title: 'Avg_of_waiting_time', value: '00:00:00' },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats',
    describeRoute({
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Chats Status',
      description:
        'Retrieves the status of chats for a specific time duration.\nPermission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-dashboards-charts-chats',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    open: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    closed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    queued: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    onhold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: { open: 2, closed: 18, queued: 0, onhold: 0, success: true },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats-per-agent',
    describeRoute({
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Chat Status of Agents',
      description:
        'Retrieves the status of chats per agent for a specific time duration.\nPermission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-dashboards-charts-chats-per-agent',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'test.cat': Schema.optionalKey(
                      Schema.Struct({
                        open: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        closed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    'test.cat': { open: 1, closed: 4 },
                    'kim.jane': { open: 1, closed: 3 },
                    'lee.keith': { open: 0, closed: 4 },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/agents-status',
    describeRoute({
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Status of Agents',
      description:
        'Retrieves the number of agents for each status.\nPermission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-dashboards-charts-agents-status',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    offline: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    away: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    busy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    available: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: { _id: null, offline: 78, away: 5, busy: 0, available: 3, success: true },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ departmentId: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/chats-per-department',
    describeRoute({
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Chats Status for Departments',
      description:
        'Retrieves the status of chats for each department.\nPermission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-dashboards-charts-chats-per-department',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Test: Schema.optionalKey(
                      Schema.Struct({
                        open: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        closed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    Sales: Schema.optionalKey(
                      Schema.Struct({
                        open: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        closed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    Finance: Schema.optionalKey(
                      Schema.Struct({
                        open: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        closed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    Test: { open: 1, closed: 0 },
                    Sales: { open: 0, closed: 9 },
                    Finance: { open: 0, closed: 1 },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/charts/timings',
    describeRoute({
      tags: ['Omnichannel Dashboards'],
      summary: 'Get Chat Times',
      description: 'Permission required: `view-livechat-manager`',
      operationId: 'get-api-v1-livechat-analytics-dashboards-charts-timings',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    response: Schema.optionalKey(
                      Schema.Struct({
                        avg: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        longest: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    reaction: Schema.optionalKey(
                      Schema.Struct({
                        avg: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        longest: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    chatDuration: Schema.optionalKey(
                      Schema.Struct({
                        avg: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        longest: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    response: { avg: 0, longest: 0 },
                    reaction: { avg: 0, longest: 0 },
                    chatDuration: { avg: 0, longest: 0 },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          departmentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/livechat/analytics/dashboards/charts-data',
    describeRoute({
      summary: 'Get Analytics Chart Data',
      tags: ['Omnichannel Dashboards'],
      responses: {
        '200': {
          description:
            'OK\r\nIn the response, the `dataLabels` array is a list of dates within the specified date range. The `dataPoints` array refers to the chart analytics for the corresponding dates and the chart label.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    chartLabel: Schema.optionalKey(Schema.String),
                    dataLabels: Schema.optionalKey(Schema.Array(Schema.String)),
                    dataPoints: Schema.optionalKey(
                      Schema.Array(Schema.Number.check(Schema.isInt())),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    chartLabel: 'Total_conversations',
                    dataLabels: ['10/1', '10/2', '10/3', '10/4', '10/5', '10/6'],
                    dataPoints: [0, 0, 0, 0, 0, 0],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: 'User does not have the permissions required for this action',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'get-api-v1-livechat-livechat-analytics-dashboards-charts-data',
      description:
        'View the Omnichannel analytics chart data by chart name within a specific duration. On the workspace UI, you can access this feature by going to `Manage` > `Omnichannel` > `Analytics`.\n\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n|7.11.0            | Added       |',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01'] }),
          end: Schema.String.annotate({ jsonSchemaExamples: ['2025-10-01'] }),
          chartName: Schema.String.annotate({ jsonSchemaExamples: ['Total_conversations'] }),
          departmentId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['64181a0728384134ed600dcc'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/inquiries.list',
    describeRoute({
      tags: ['Omnichannel Inquiries'],
      summary: 'Get Inquiries List',
      description:
        "Lists all open inquiries. An incoming chat that has not yet been taken by the agent is called an inquiry. After it's been taken by the agent it is referred to as room.\nPermission required: `view-livechat-manager`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.2.0            | Added       |",
      operationId: 'get-api-v1-livechat-inquiries.list',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    inquiries: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          status: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    inquiries: [
                      {
                        _id: 'GpxfRo8TaPHfsnnC5',
                        rid: 'EbQjtCosHJWLQmQYT',
                        name: 'Marcos Defendi',
                        ts: '2019-06-11T19:01:57.424Z',
                        status: 'queued',
                      },
                    ],
                    offset: 0,
                    count: 1,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          department: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/inquiries.take',
    describeRoute({
      tags: ['Omnichannel Inquiries'],
      summary: 'Take Inquiry',
      description:
        'Join an open inquiry.\nPermission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.2.0            | Added       |',
      operationId: 'post-api-v1-livechat-inquiries.take',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'inquiryId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inquiryId: Schema.String.annotate({ description: 'The inquiry ID.' }),
          userId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's (agent) ID who is taking the inquiry. The user must have `view-l-room` permission.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/inquiries.queuedForUser',
    describeRoute({
      tags: ['Omnichannel Inquiries'],
      summary: 'List Queued User Inquiries',
      description:
        'Permission required: `view-l-room`\nThe `livechat/inquiries.queued` endpoint has been removed from 7.0. Use this endpoint instead.',
      operationId: 'get-api-v1-livechat-inquiries.queuedForUser',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    inquiries: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          department: Schema.optionalKey(Schema.String),
                          message: Schema.optionalKey(Schema.String),
                          status: Schema.optionalKey(Schema.String),
                          v: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              token: Schema.optionalKey(Schema.String),
                              status: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          t: Schema.optionalKey(Schema.String),
                          queueOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          estimatedWaitingTimeQueue: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          estimatedServiceTimeAt: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    inquiries: [
                      {
                        _id: 'xn5sKBatdkgDfjDLC',
                        rid: '8AuphbFBSNBjeZQFs',
                        name: 'hk',
                        ts: '2021-07-22T14:28:57.987Z',
                        department: 'CAJioQNAvLnYWTy8i',
                        message: '',
                        status: 'queued',
                        v: {
                          _id: 'hPF84vuahYBZugM8L',
                          username: 'guest-535',
                          token: 'zdynf0a9vsiiiq1dlf9abf',
                          status: 'offline',
                        },
                        t: 'l',
                        queueOrder: 1,
                        estimatedWaitingTimeQueue: 0,
                        estimatedServiceTimeAt: '2021-07-22T14:28:57.987Z',
                        _updatedAt: '2021-07-22T14:37:28.470Z',
                      },
                      {
                        _id: 'g6FY2B8PNwneteRG9',
                        rid: 'iZ7XDSgcjBgczqko9',
                        name: 'dk',
                        ts: '2021-07-22T14:28:07.350Z',
                        department: 'CAJioQNAvLnYWTy8i',
                        message: '',
                        status: 'queued',
                        v: {
                          _id: 'ycwLFcaH4ey9XYYvu',
                          username: 'guest-534',
                          token: 'ili20miimhh8x33ld0b5de',
                          status: 'offline',
                        },
                        t: 'l',
                        queueOrder: 1,
                        estimatedWaitingTimeQueue: 0,
                        estimatedServiceTimeAt: '2021-07-22T14:28:07.350Z',
                        _updatedAt: '2021-07-22T14:28:24.521Z',
                      },
                    ],
                    count: 2,
                    offset: 0,
                    total: 2,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          department: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/inquiries.getOne',
    describeRoute({
      tags: ['Omnichannel Inquiries'],
      summary: 'Get Inquiry by Room',
      description:
        'Permission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0            | Added       |',
      operationId: 'get-api-v1-livechat-inquiries.getOne',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    inquiry: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        rid: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        ts: Schema.optionalKey(Schema.String),
                        message: Schema.optionalKey(Schema.String),
                        status: Schema.optionalKey(Schema.String),
                        v: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                            token: Schema.optionalKey(Schema.String),
                            status: Schema.optionalKey(Schema.String),
                            activity: Schema.optionalKey(Schema.Array(Schema.String)),
                          }),
                        ),
                        t: Schema.optionalKey(Schema.String),
                        priorityWeight: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        estimatedWaitingTimeQueue: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        source: Schema.optionalKey(
                          Schema.Struct({ type: Schema.optionalKey(Schema.String) }),
                        ),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        lastMessage: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            rid: Schema.optionalKey(Schema.String),
                            msg: Schema.optionalKey(Schema.String),
                            ts: Schema.optionalKey(Schema.String),
                            u: Schema.optionalKey(
                              Schema.Struct({
                                _id: Schema.optionalKey(Schema.String),
                                username: Schema.optionalKey(Schema.String),
                                name: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            _updatedAt: Schema.optionalKey(Schema.String),
                            urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            md: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  type: Schema.optionalKey(Schema.String),
                                  value: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.Struct({
                                        type: Schema.optionalKey(Schema.String),
                                        value: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                  ),
                                }),
                              ),
                            ),
                          }),
                        ),
                        takenAt: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    inquiry: {
                      _id: '6560940c6a1ef5b1a2bf9324',
                      rid: 'yy8SmYKfHQ6GZdnJp',
                      name: 'kookie',
                      ts: '2023-11-24T12:16:12.370Z',
                      message: '',
                      status: 'taken',
                      v: {
                        _id: '656090576a1ef5b1a2bf919b',
                        username: 'guest-51',
                        token: '38cc8c765bf77e943f6e4319c5891f6c04',
                        status: 'online',
                        activity: ['2023-11'],
                      },
                      t: 'l',
                      priorityWeight: 99,
                      estimatedWaitingTimeQueue: 9999999,
                      source: { type: 'widget' },
                      _updatedAt: '2023-11-24T12:27:43.852Z',
                      lastMessage: {
                        _id: 'Hjwmd7bBZTiEXrywn',
                        rid: 'yy8SmYKfHQ6GZdnJp',
                        msg: 'hello',
                        ts: '2023-11-24T12:27:43.474Z',
                        u: { _id: 'CkCPNcvsvCDfmWLqC', username: 'test.cat', name: 'testCat' },
                        _updatedAt: '2023-11-24T12:27:43.820Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [
                          { type: 'PARAGRAPH', value: [{ type: 'PLAIN_TEXT', value: 'hello' }] },
                        ],
                      },
                      takenAt: '2023-11-24T12:18:19.012Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'roomId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/inquiry.setSLA',
    describeRoute({
      tags: ['Omnichannel Inquiries'],
      summary: 'Set SLA Policy to Inquiry',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nSet <a href="https://docs.rocket.chat/docs/sla-policies" target="_blank">SLA policy</a> to an inquiry. You can only set the policy for an inquiry that has not been taken by an agent.\n\nAt least one of the following permissions is required:\n* `view-l-room`\n* `manage-livechat-sla`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 5.0.0  | Added         |',
      operationId: 'put-api-v1-livechat-inquiry.setSLA',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': { value: { success: false, error: "The 'roomId' param is required" } },
                'Example 2': { value: { success: false, error: 'error-invalid-inquiry' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({ description: 'The room ID.' }),
          sla: Schema.String.annotate({ description: 'Name or ID of the SLA policy.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/inquiries.returnAsInquiry',
    describeRoute({
      summary: 'Move Chat to Inquiry',
      tags: ['Omnichannel Inquiries'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(Schema.Boolean),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': { value: { result: true, success: true } },
                'Inquiry already exists': { value: { result: false, success: true } },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: { 'Example 1': { value: { success: false, error: 'room-closed' } } },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-livechat-inquiries.returnAsInquiry',
      description:
        'This endpoint is used to move an open chat to the queue. Permission required: `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.12.0            | Added       |',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({
            description: 'Enter the room ID that you want to return to the queue.',
          }),
          departmentId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Enter the department ID that the chat is part of.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/integrations.settings',
    describeRoute({
      tags: ['Livechat'],
      summary: 'Get Livechat Integrations',
      description:
        'Retrieves a list of integration settings.\nPermission required: `view-livechat-manager`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added       |',
      operationId: 'get-api-v1-livechat-integrations.settings',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    settings: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          autocomplete: Schema.optionalKey(Schema.Boolean),
                          blocked: Schema.optionalKey(Schema.Boolean),
                          createdAt: Schema.optionalKey(Schema.String),
                          group: Schema.optionalKey(Schema.String),
                          hidden: Schema.optionalKey(Schema.Boolean),
                          i18nDescription: Schema.optionalKey(Schema.String),
                          i18nLabel: Schema.optionalKey(Schema.String),
                          packageValue: Schema.optionalKey(Schema.String),
                          secret: Schema.optionalKey(Schema.Boolean),
                          section: Schema.optionalKey(Schema.String),
                          sorter: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          ts: Schema.optionalKey(Schema.String),
                          type: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                          valueSource: Schema.optionalKey(Schema.String),
                          meteorSettingsValue: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    settings: [
                      {
                        _id: 'Livechat_secret_token',
                        _updatedAt: '2019-10-17T13:56:07.285Z',
                        autocomplete: true,
                        blocked: false,
                        createdAt: '2019-10-07T18:52:20.484Z',
                        group: 'Livechat',
                        hidden: false,
                        i18nDescription: 'Livechat_secret_token_Description',
                        i18nLabel: 'Secret_token',
                        packageValue: '',
                        secret: true,
                        section: 'CRM_Integration',
                        sorter: 25,
                        ts: '2019-10-07T21:00:01.287Z',
                        type: 'string',
                        value: '',
                        valueSource: 'meteorSettingsValue',
                        meteorSettingsValue: '',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/queue',
    describeRoute({
      tags: ['Livechat'],
      summary: 'Get Livechat Queue',
      description:
        'Permission required: `view-l-room`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0             | Added       |',
      operationId: 'get-api-v1-livechat-queue',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    queue: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          chats: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          user: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              status: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          department: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    queue: [
                      {
                        chats: 1,
                        user: {
                          _id: 'CaevAPDbXN252kyXa',
                          username: 'marcos.defendi',
                          status: 'online',
                        },
                        department: { _id: '457diLwcQMmdpaTjo', name: 'Department 1' },
                      },
                      {
                        chats: 2,
                        user: {
                          _id: 'CaevAPDbXN252kyXa',
                          username: 'marcos.defendi',
                          status: 'online',
                        },
                        department: { _id: '5mt9oEtQxuMMH23Co', name: 'Department 2' },
                      },
                    ],
                    count: 2,
                    offset: 0,
                    total: 2,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          departmentId: Schema.optionalKey(Schema.String),
          agentId: Schema.optionalKey(Schema.String),
          includeOfflineAgents: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/sms-incoming/:service',
    describeRoute({
      tags: ['Livechat'],
      summary: 'Livechat SMS Incoming (Twilio)',
      description:
        'Receive SMS.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added      |',
      operationId: 'post-api-v1-livechat-sms-incoming-service',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['<Response></Response>'] }),
                ),
              ),
              examples: { default: { value: '<Response></Response>' } },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ service: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          From: Schema.optionalKey(Schema.String),
          To: Schema.optionalKey(Schema.String),
          Body: Schema.optionalKey(Schema.String),
          ToCountry: Schema.optionalKey(Schema.String),
          ToState: Schema.optionalKey(Schema.String),
          ToCity: Schema.optionalKey(Schema.String),
          ToZip: Schema.optionalKey(Schema.String),
          FromCountry: Schema.optionalKey(Schema.String),
          FromState: Schema.optionalKey(Schema.String),
          FromCity: Schema.optionalKey(Schema.String),
          FromZip: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/config/routing',
    describeRoute({
      summary: 'Get Livechat Routing Configuration',
      tags: ['Livechat'],
      responses: {
        '200': {
          description:
            'OK\r\nThe parameters in the response indicate whether the specific livechat setting in the workspace is enabled or not.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    config: Schema.optionalKey(
                      Schema.Struct({
                        previewRoom: Schema.optionalKey(Schema.Boolean),
                        showConnecting: Schema.optionalKey(Schema.Boolean),
                        showQueue: Schema.optionalKey(Schema.Boolean),
                        showQueueLink: Schema.optionalKey(Schema.Boolean),
                        returnQueue: Schema.optionalKey(Schema.Boolean),
                        enableTriggerAction: Schema.optionalKey(Schema.Boolean),
                        autoAssignAgent: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    config: {
                      previewRoom: false,
                      showConnecting: false,
                      showQueue: false,
                      showQueueLink: true,
                      returnQueue: false,
                      enableTriggerAction: true,
                      autoAssignAgent: true,
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-livechat-config-routing',
      description:
        'This endpoint returns the livechat routing configuration. It is called automatically when logging into the application to make the Omnichannel/livechat features available in the client.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.11.0            | Added       |\n           ',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/triggers',
    describeRoute({
      tags: ['Livechat Triggers'],
      summary: 'Get List of Livechat Triggers',
      description:
        'Permission required: `view-livechat-manager`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added       |',
      operationId: 'get-api-v1-livechat-triggers',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    triggers: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          description: Schema.optionalKey(Schema.String),
                          enabled: Schema.optionalKey(Schema.Boolean),
                          runOnce: Schema.optionalKey(Schema.Boolean),
                          conditions: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                name: Schema.optionalKey(Schema.String),
                                value: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          ),
                          actions: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                name: Schema.optionalKey(Schema.String),
                                params: Schema.optionalKey(
                                  Schema.Struct({
                                    sender: Schema.optionalKey(Schema.String),
                                    msg: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                              }),
                            ),
                          ),
                          _updatedAt: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    triggers: [
                      {
                        _id: 'Lk52shJFYyb55trw8',
                        name: 'test',
                        description: 'test',
                        enabled: true,
                        runOnce: true,
                        conditions: [{ name: 'page-url', value: '' }],
                        actions: [{ name: 'send-message', params: { sender: '', msg: '' } }],
                        _updatedAt: '2019-10-04T15:36:29.695Z',
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/triggers',
    describeRoute({
      summary: 'Create or Update Livechat Triggers',
      tags: ['Livechat Triggers'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'description' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: 'must be equal to one of the allowed values [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      operationId: 'post-api-v1-livechat-triggers',
      description:
        'Permission required: `view-livechat-manager`\n\nSee the <a href="https://docs.rocket.chat/docs/livechat-triggers" target="_blank">Livechat Triggers</a> guide for more information.',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If you want to update a trigger, enter the trigger ID.',
              jsonSchemaExamples: ['65fa8f42482d68e364'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'Enter a name for the trigger.',
            jsonSchemaExamples: ['test-trigger'],
          }),
          description: Schema.String.annotate({
            description: 'Enter a description for the trigger.',
            jsonSchemaExamples: ['Test trigger with the endpoint.'],
          }),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Whether the trigger is enabled for use or not.',
          }),
          runOnce: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Whether the trigger will be run only once for each visitor.',
          }),
          conditions: Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The condition that should take place for the trigger to execute. The possible values are:\n* `time-on-site`: The amount of time a visitor is on the site.\n* `page-url`: The site URL that a visitor visits.\n* `chat-opened-by-visitor`: The chat is opened by the visitor.\n* `after-guest-registration`: The guest is registered to the chat.',
                }),
              ),
              value: Schema.optionalKey(
                Schema.Union([Schema.Number, Schema.String]).annotate({
                  description:
                    'Enter the value of the `page-url` (string) or the `time-on-site`, in seconds (number). Otherwise, you can enter `null`.',
                }),
              ),
            }),
          ).annotate({ description: 'Enter the conditions for the trigger to execute.' }),
          actions: Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The name of the trigger action that takes place. The possible values are:\r\n* `send-message`: A message is sent to the visitor.\r\n* `use-external-service`: An external service is used for the trigger action.',
                }),
              ),
              params: Schema.optionalKey(
                Schema.Struct({
                  sender: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The sender of the trigger action. The possible values are:\r\n* `queue`: Impersonate the next available agent in the queue.\r\n* `custom`: Use a specific agent or bot.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Enter the name of the agent or bot that you want to use, if the `sender` is `custom`.',
                    }),
                  ),
                  msg: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Enter a message for the visitor, if the action `name` is `send-message`.',
                    }),
                  ),
                  serviceUrl: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Enter the external service URL you want to use, if the action `name` is `use-external-service`.',
                      jsonSchemaExamples: ['http://localhost:3000/api/vX'],
                    }),
                  ),
                  serviceTimeout: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Enter the service timeout value, in seconds, if the action `name` is `use-external-service`.',
                      jsonSchemaExamples: [5000],
                    }),
                  ),
                  serviceFallbackMessage: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Enter a message when the service is not accessible, if the action `name` is `use-external-service`.',
                      jsonSchemaExamples: ['Were sorry, we cannot complete your request'],
                    }),
                  ),
                }).annotate({ description: 'Enter the parameter values for the trigger action.' }),
              ),
            }),
          ).annotate({ description: 'The actions that take place once the trigger is executed.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/triggers/:_id',
    describeRoute({
      tags: ['Livechat Triggers'],
      summary: 'Get Livechat Trigger',
      description:
        'Get the details about a specific trigger.\nPermission required: `view-livechat-manager`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.2.0             | Added       |',
      operationId: 'get-api-v1-livechat-triggers-_id',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    trigger: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        enabled: Schema.optionalKey(Schema.Boolean),
                        runOnce: Schema.optionalKey(Schema.Boolean),
                        conditions: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        actions: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(Schema.String),
                              params: Schema.optionalKey(
                                Schema.Struct({
                                  sender: Schema.optionalKey(Schema.String),
                                  msg: Schema.optionalKey(Schema.String),
                                }),
                              ),
                            }),
                          ),
                        ),
                        _updatedAt: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    trigger: {
                      _id: 'Lk52shJFYyb55trw8',
                      name: 'test',
                      description: 'test',
                      enabled: true,
                      runOnce: true,
                      conditions: [{ name: 'page-url', value: '' }],
                      actions: [{ name: 'send-message', params: { sender: '', msg: '' } }],
                      _updatedAt: '2019-10-04T15:36:29.695Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/triggers/:_id',
    describeRoute({
      summary: 'Delete a trigger',
      tags: ['Livechat Triggers'],
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      operationId: 'delete-api-v1-livechat-triggers-_id',
      description: 'Permission required: `view-livechat-manager`',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/triggers/external-service/test',
    describeRoute({
      summary: 'Test Trigger with External Service',
      tags: ['Livechat Triggers'],
      responses: {
        '200': {
          description:
            'OK\n\nRocket.Chat sends a request to the webhook containing a payload of the visitor metadata. The webhook returns the response as demonstrated in this example.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    triggerId: Schema.optionalKey(Schema.String),
                    response: Schema.optionalKey(
                      Schema.Struct({
                        statusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        contents: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              msg: Schema.optionalKey(Schema.String),
                              order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }),
                          ),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    triggerId: 'test-trigger',
                    response: {
                      statusCode: 200,
                      contents: [
                        {
                          msg: 'Welcome to our support center, Morgan! How can we assist you today?',
                          order: 0,
                        },
                        {
                          msg: "Feel free to ask any questions you have. We're here to help!",
                          order: 1,
                        },
                      ],
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'webhookUrl' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-livechat-triggers-external-service-test',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nTest your Livechat trigger setup with external service using this endpoint. Make sure that you have created the <a href=\'https://docs.rocket.chat/docs/livechat-triggers\' target=\'_blank\'>trigger</a>. Permission required: `view-livechat-manager`. Rate limit applies: 15 requests per 60000 milliseconds.',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookUrl: Schema.String.annotate({
            description: 'Enter the external webhook URL.',
            jsonSchemaExamples: ['https://webhook.site/2f5df6a1-592c-4d9f-8f36-ab15ca3caf23'],
          }),
          timeout: Schema.String.annotate({
            description:
              'Enter the time in milliseconds to wait for the external service to respond before cancelling the request.',
            jsonSchemaExamples: ['10000'],
          }),
          fallbackMessage: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Request timeout')),
          ).annotate({ description: 'Enter the message to send after the timeout ends.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/monitors',
    describeRoute({
      tags: ['Omnichannel Monitors'],
      summary: 'Get List of Monitors',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nRetrieves a list of <a href=\'https://docs.rocket.chat/docs/monitors\' target=\'_blank\'>monitors</a>.\nPermission required: `manage-livechat-monitors`',
      operationId: 'get-api-v1-livechat-monitors',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    monitors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          username: Schema.optionalKey(Schema.String),
                          emails: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                address: Schema.optionalKey(Schema.String),
                                verified: Schema.optionalKey(Schema.Boolean),
                              }),
                            ),
                          ),
                          status: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          statusLivechat: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    monitors: [
                      {
                        _id: 'gxcJTYapi5mPxuAme',
                        username: 'Bruno',
                        emails: [{ address: '', verified: false }],
                        status: 'offline',
                        name: 'Bruno',
                        statusLivechat: 'not-available',
                      },
                      {
                        _id: 'QDHWqcubZunM8C4NR',
                        username: 'gomes',
                        emails: [{ address: '', verified: true }],
                        status: 'offline',
                        name: ' Gomes',
                        statusLivechat: 'not-available',
                      },
                    ],
                    count: 2,
                    offset: 0,
                    total: 2,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
          text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/monitors/:username',
    describeRoute({
      tags: ['Omnichannel Monitors'],
      summary: 'Get a Monitor',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet details of a specific monitor.\nPermission required: `manage-livechat-monitors`',
      operationId: 'get-api-v1-livechat-monitors-username',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    emails: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          address: Schema.optionalKey(Schema.String),
                          verified: Schema.optionalKey(Schema.Boolean),
                        }),
                      ),
                    ),
                    status: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    statusLivechat: Schema.optionalKey(Schema.String),
                    livechat: Schema.optionalKey(
                      Schema.Struct({
                        maxNumberSimultaneousChat: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    _id: 'RSb7exHJsiKqwRjPF',
                    username: '1-agent',
                    emails: [{ address: '1-agent@g.c', verified: false }],
                    status: 'offline',
                    name: '1-agent',
                    statusLivechat: 'not-available',
                    livechat: { maxNumberSimultaneousChat: '4' },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/monitors.delete',
    describeRoute({
      summary: 'Delete a Monitor',
      tags: ['Omnichannel Monitors'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    errorType: Schema.optionalKey(Schema.String),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    errorType: 'error-invalid-params',
                    error: "must have required property 'username'",
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-livechat-monitors.delete',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nDelete an Omnichannel monitor. Permission required: `manage-livechat-monitors`',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({
            description: 'Enter the username that you want to remove as the monitor.',
            jsonSchemaExamples: ['test.user'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/monitors.create',
    describeRoute({
      summary: 'Create a Monitor',
      tags: ['Omnichannel Monitors'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    roles: Schema.optionalKey(Schema.Array(Schema.String)),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    _id: 'J6Q87AnWP5aNc9xhx',
                    username: 'cat.kat',
                    roles: ['user', 'livechat-agent'],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    errorType: Schema.optionalKey(Schema.String),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    errorType: 'error-invalid-params',
                    error: "must have required property 'username'",
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-livechat-monitors.create',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nAdd a user as monitor. Permission required: `manage-livechat-monitors`',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({
            description: 'Enter the username that you want to add as monitor.',
            jsonSchemaExamples: ['test.user'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/priorities',
    describeRoute({
      tags: ['Omnichannel Priorities'],
      summary: 'Get List of Priorities',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nRetrieves list of existing <a href=\'https://docs.rocket.chat/docs/priorities\' target=\'_blank\'>priorities</a>. At least one of the following permissions is required:\n  * `manage-livechat-priorities`\n  * `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
      operationId: 'get-api-v1-livechat-priorities',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    priorities: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          i18n: Schema.optionalKey(Schema.String),
                          sortItem: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          dirty: Schema.optionalKey(Schema.Boolean),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    priorities: [
                      {
                        _id: '64007cc2fa0ed7dd905092e3',
                        i18n: 'Lowest',
                        sortItem: 5,
                        dirty: false,
                      },
                      { _id: '64007cc2fa0ed7dd905092e4', i18n: 'Low', sortItem: 4, dirty: false },
                      {
                        _id: '64007cc2fa0ed7dd905092e5',
                        i18n: 'Medium',
                        sortItem: 3,
                        dirty: false,
                      },
                      { _id: '64007cc2fa0ed7dd905092e6', i18n: 'High', sortItem: 2, dirty: false },
                      {
                        _id: '64007cc2fa0ed7dd905092e7',
                        i18n: 'Highest',
                        sortItem: 1,
                        dirty: false,
                      },
                    ],
                    count: 5,
                    offset: 0,
                    total: 5,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
          text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/priorities/:priorityId',
    describeRoute({
      tags: ['Omnichannel Priorities'],
      summary: 'Get a Priority',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet details of a specific priority.\nAt least one of the following permissions is required:\n  * `manage-livechat-priorities`\n  * `view-l-room`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 6.0.0  | Added         |',
      operationId: 'get-api-v1-livechat-priorities-priorityId',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    i18n: Schema.optionalKey(Schema.String),
                    sortItem: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    dirty: Schema.optionalKey(Schema.Boolean),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    _id: '64007cc2fa0ed7dd905092e3',
                    i18n: 'Lowest',
                    sortItem: 5,
                    dirty: false,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ priorityId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/priorities/:priorityId',
    describeRoute({
      tags: ['Omnichannel Priorities'],
      summary: 'Update Priority',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nUpdate an existing priority.\nPermission required: `manage-livechat-priorities`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
      operationId: 'put-api-v1-livechat-priorities-priorityId',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: 'must match exactly one schema in oneOf [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ priorityId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the priority.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/priorities.reset',
    describeRoute({
      summary: 'Check Priority Reset',
      tags: ['Omnichannel Priorities'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    reset: Schema.optionalKey(Schema.Boolean),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: { 'Example 1': { value: { reset: true, success: true } } },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-livechat-priorities.reset',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nUse this endpoint to check whether or not you can reset the priorities or not. You cannot reset priorities if the values are already in the default state. Once you edit the priorities, you get the option to reset them. Permission required: `manage-livechat-priorities`',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/priorities.reset',
    describeRoute({
      summary: 'Reset Priorities',
      operationId: 'post-livechat-priorities.reset',
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nThis endpoint resets all priorities back to default.\nPermission required: `manage-livechat-priorities`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
      tags: ['Omnichannel Priorities'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/tags',
    describeRoute({
      tags: ['Omnichannel Tags'],
      summary: 'Get List of Tags',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nRetrieves list of <a href=\'https://docs.rocket.chat/docs/tags\' target=\'_blank\'>tags</a>. Here are some important details to note when retrieving tags:\n- By default, only tags not linked to any department are returned.\n- To retrieve all tags in the workspace, set the `viewAll` parameter to `true`.\n- If a `department` is specified, the response includes both the tags associated with that department and those not linked to any department.\n\nAt least one of the following permissions is required:\n  * `view-l-room`\n  * `manage-livechat-tags`',
      operationId: 'get-api-v1-livechat-tags',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    tags: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          numDepartments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          departments: Schema.optionalKey(Schema.Array(Schema.String)),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          description: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    tags: [
                      {
                        _id: 'nNJntq2n6GBdR8JC4',
                        name: '331',
                        numDepartments: 2,
                        departments: ['kxL4qaa29SMpy3ZXG', 'WRY3EFGAT9Xh5NFBv'],
                        _updatedAt: '2022-11-28T07:17:31.973Z',
                        description: 'xfgh',
                      },
                      {
                        _id: 'bhA8DPhSdeBEJ2C94',
                        name: 'QA-Passed',
                        numDepartments: 0,
                        departments: [],
                        _updatedAt: '2022-08-30T12:14:54.173Z',
                      },
                      {
                        _id: 'b8mvKqZXiAw36pDqE',
                        name: 'VoIP',
                        description: 'voip test',
                        numDepartments: 0,
                        departments: [],
                        _updatedAt: '2022-03-01T06:27:43.113Z',
                      },
                      {
                        _id: 'GR6zxTM5PMHxGwud6',
                        name: 't1',
                        description: 'test1',
                        numDepartments: 1,
                        departments: ['kxL4qaa29SMpy3ZXG'],
                        _updatedAt: '2023-01-04T14:02:29.038Z',
                      },
                    ],
                    count: 4,
                    offset: 0,
                    total: 4,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          text: Schema.optionalKey(Schema.String),
          department: Schema.optionalKey(Schema.String),
          viewAll: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/tags/:tagId',
    describeRoute({
      tags: ['Omnichannel Tags'],
      summary: 'Get a Tag',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nAt least one of the following permissions is required:\n  * `view-l-room`\n  * `manage-livechat-tags`',
      operationId: 'get-api-v1-livechat-tags-tagId',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    numDepartments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    departments: Schema.optionalKey(Schema.Array(Schema.String)),
                    _updatedAt: Schema.optionalKey(Schema.String),
                    description: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    _id: 'nNJntq2n6GBdR8JC4',
                    name: '331',
                    numDepartments: 2,
                    departments: ['kxL4qaa29SMpy3ZXG', 'WRY3EFGAT9Xh5NFBv'],
                    _updatedAt: '2022-11-28T07:17:31.973Z',
                    description: 'test',
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: { 'Example 1': { value: { success: false, error: 'Tag not found' } } },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tagId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/tags.delete',
    describeRoute({
      summary: 'Delete a tag',
      tags: ['Omnichannel Tags'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: { 'Example 1': { value: { success: false, error: 'Tag not found' } } },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-livechat-tags.delete',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nThis endpoint is used to delete an Omnichannel tag from the workspace. Permission required: `manage-livechat-tags`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|7.12.0         | Added       |',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'Enter the tag ID that you want to delete.',
            jsonSchemaExamples: ['682223ba30c9c71254e46012'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/tags.save',
    describeRoute({
      summary: 'Create a Tag',
      tags: ['Omnichannel Tags'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    name: Schema.optionalKey(Schema.String),
                    description: Schema.optionalKey(Schema.String),
                    numDepartments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    departments: Schema.optionalKey(Schema.Array(Schema.String)),
                    _id: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'New tag created': {
                  value: {
                    name: 'apiTag01',
                    description: 'testing api endpoint',
                    numDepartments: 1,
                    departments: ['TEST-DEPT'],
                    _id: '69536ca06ff48667974be86d',
                    success: true,
                  },
                },
                'Updated existing tag': {
                  value: {
                    name: 'apiTag-updated',
                    description: 'testing api endpoint',
                    numDepartments: 1,
                    departments: ['TEST-DEPT'],
                    _updatedAt: '2025-12-30T06:06:00.995Z',
                    _id: '69536b7a6ff48667974be86b',
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    errorType: Schema.optionalKey(Schema.String),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    errorType: 'error-invalid-params',
                    error: "must have required property 'tagData'",
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-livechat-tags.save',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto"></div>\n\nUse this endpoint to create an Omnichannel tag. Permission required: `manage-livechat-tags`',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagData: Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Enter a name for the tag.',
                jsonSchemaExamples: ['Support'],
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: "Enter the tag's description.",
                jsonSchemaExamples: ['Tag for support team'],
              }),
            ),
          }),
          tagDepartments: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['["68304887113ac52640bc1ca6"]'] }),
            ).annotate({ description: 'Enter the department IDs that can use this tag.' }),
          ),
          _id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Use this parameter to update an existing tag.',
              jsonSchemaExamples: ['69536b596ff48667974be868'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units',
    describeRoute({
      summary: 'Get List of Units',
      tags: ['Omnichannel Units'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    units: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          visibility: Schema.optionalKey(Schema.String),
                          type: Schema.optionalKey(Schema.String),
                          numMonitors: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          numDepartments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          _updatedAt: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    units: [
                      {
                        _id: 'SB3Z7uuEvd3aKPjnE',
                        name: '12345',
                        visibility: 'public',
                        type: 'u',
                        numMonitors: 3,
                        numDepartments: 3,
                        _updatedAt: '2022-09-15T14:55:32.338Z',
                      },
                      {
                        _id: 'uiPBkzcau5hrWwBkG',
                        name: 'C',
                        visibility: 'public',
                        type: 'u',
                        numMonitors: 1,
                        numDepartments: 3,
                        _updatedAt: '2022-08-29T20:18:07.442Z',
                      },
                      {
                        _id: 'jsNuTwygAAWFPkt8u',
                        name: 'Mtest',
                        visibility: 'public',
                        type: 'u',
                        numMonitors: 1,
                        numDepartments: 1,
                        _updatedAt: '2022-09-15T11:44:32.103Z',
                      },
                      {
                        _id: 'LnM2rzbknjYSkkd5p',
                        name: 'Sales Unit',
                        visibility: 'public',
                        type: 'u',
                        numMonitors: 1,
                        numDepartments: 2,
                        _updatedAt: '2022-09-15T11:44:15.721Z',
                      },
                      {
                        _id: 'y6TXZeTzn4mAxDhL2',
                        name: 'TestDept1',
                        visibility: 'public',
                        type: 'u',
                        numMonitors: 4,
                        numDepartments: 1,
                        _updatedAt: '2022-08-30T09:55:19.240Z',
                      },
                      {
                        _id: 'xiAnkznAh4RSJ8DQT',
                        name: 'abc',
                        visibility: 'public',
                        type: 'u',
                        numMonitors: 1,
                        numDepartments: 3,
                        _updatedAt: '2023-01-03T10:19:58.219Z',
                      },
                      {
                        _id: 'TGjc7wN84KxQup9cF',
                        name: 'business unit test',
                        visibility: 'public',
                        type: 'u',
                        numMonitors: 3,
                        numDepartments: 1,
                        _updatedAt: '2022-11-21T11:16:01.698Z',
                      },
                    ],
                    count: 7,
                    offset: 0,
                    total: 7,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      operationId: 'get-api-v1-livechat-units',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/units',
    describeRoute({
      summary: 'Create Unit',
      operationId: 'post-api-v1-livechat-units',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    name: Schema.optionalKey(Schema.String),
                    visibility: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                    numMonitors: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    numDepartments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    _updatedAt: Schema.optionalKey(Schema.String),
                    _id: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    name: 'unitxx2',
                    visibility: 'public',
                    type: 'u',
                    numMonitors: 1,
                    numDepartments: 1,
                    _updatedAt: '2021-12-06T14:30:27.744Z',
                    _id: 'o5zNtKy7BcTMgyXtm',
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'unitData' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: 'must NOT have additional properties [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      tags: ['Omnichannel Units'],
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nCreate a <a href=\'https://docs.rocket.chat/docs/units\' target=\'_blank\'>unit</a> to group departments. Permission required: `manage-livechat-units`\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|9.1.0         | Unknown top-level and `unitData` fields return `400`. Validation error messages changed. |\n|4.2.0         | Added       |',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unitData: Schema.Struct({
            name: Schema.String.annotate({
              description: 'The name of the unit that you are creating.',
              jsonSchemaExamples: ['unitxx2'],
            }),
            visibility: Schema.String.annotate({
              description: 'The visibility of the unit. For example, `public` or `private`.',
            }),
          }).annotate({ description: 'The object containing the unit information.' }),
          unitMonitors: Schema.Array(
            Schema.Struct({
              monitorId: Schema.String.annotate({
                description: 'The monitor ID that you want to add to the unit.',
                jsonSchemaExamples: ['GT67Tv6x5p5y5xZWN'],
              }),
              username: Schema.String.annotate({
                description: 'The user name of the monitor.',
                jsonSchemaExamples: ['testerio'],
              }),
            }),
          ).annotate({ description: 'The object containing the unit monitors information.' }),
          unitDepartments: Schema.Array(
            Schema.Struct({
              departmentId: Schema.String.annotate({
                description: 'The department ID that you want to add to the unit.',
                jsonSchemaExamples: ['CgM4vfNNtj8t4QEMd'],
              }),
            }),
          ).annotate({ description: 'The object containing the department information.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:id',
    describeRoute({
      summary: 'Get a Unit',
      operationId: 'get-api-v1-livechat-units-unitId',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    visibility: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                    numMonitors: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    numDepartments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    _updatedAt: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    _id: 'LnM2rzbknjYSkkd5p',
                    name: 'Sales Unit',
                    visibility: 'public',
                    type: 'u',
                    numMonitors: 1,
                    numDepartments: 2,
                    _updatedAt: '2022-09-15T11:44:15.721Z',
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet details of a specific unit.\n\nPermission required: `manage-livechat-units`',
      tags: ['Omnichannel Units'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/units/:id',
    describeRoute({
      summary: 'Update Unit',
      tags: ['Omnichannel Units'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    name: Schema.optionalKey(Schema.String),
                    visibility: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                    numMonitors: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    numDepartments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    _updatedAt: Schema.optionalKey(Schema.String),
                    _id: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    name: 'unitxx2',
                    visibility: 'private',
                    type: 'u',
                    numMonitors: 1,
                    numDepartments: 1,
                    _updatedAt: '2021-12-06T14:40:59.478Z',
                    _id: 'o5zNtKy7BcTMgyXtm',
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: 'must NOT have additional properties [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      operationId: 'post-api-v1-livechat-units-id',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|9.1.0         | Unknown top-level body fields return `400`. Validation error messages changed. |\n|4.2.0         | Added       |',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unitData: Schema.Struct({
            name: Schema.String.annotate({
              description: 'The name of the unit that you are creating.',
            }),
            visibility: Schema.String.annotate({
              description: 'The visibility of the unit. For example, `public` or `private`.',
            }),
          }).annotate({ description: 'The object containing the unit data.' }),
          unitMonitors: Schema.Array(
            Schema.Struct({
              monitorId: Schema.String.annotate({
                description: 'The monitor ID that you want to add to the unit.',
              }),
              username: Schema.String.annotate({ description: 'The user name of the monitor.' }),
            }),
          ).annotate({ description: 'The object containing the unit monitors information.' }),
          unitDepartments: Schema.Array(
            Schema.Struct({
              departmentId: Schema.String.annotate({
                description: 'The department ID that you want to add to the unit.',
              }),
            }),
          ).annotate({ description: 'The object containing the department information.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/units/:id',
    describeRoute({
      summary: 'Delete a Unit',
      tags: ['Omnichannel Units'],
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      operationId: 'delete-api-v1-livechat-units-id',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|4.2.0         | Added       |',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:unitId/monitors',
    describeRoute({
      summary: 'Get List of Unit Monitors',
      operationId: 'get-api-v1-livechat-units-unitId-monitors',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    monitors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          monitorId: Schema.optionalKey(Schema.String),
                          unitId: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          username: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    monitors: [
                      {
                        _id: 'Gv8rxcv4WTEDnnGiT',
                        monitorId: 'MJk4XK5QpsFWJzmSz',
                        unitId: 'TGjc7wN84KxQup9cF',
                        _updatedAt: '2022-11-21T11:16:01.708Z',
                        username: 'jjay',
                      },
                      {
                        _id: 'dvSh7G6WW6J5XykQw',
                        monitorId: 'GdyoCfHfd3um5N9vP',
                        unitId: 'TGjc7wN84KxQup9cF',
                        _updatedAt: '2022-11-21T11:16:01.718Z',
                        username: 'j.coel',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet the list of monitors associated with a specific unit.\n\nPermission required: `manage-livechat-units`',
      tags: ['Omnichannel Units'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ unitId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:unitId/departments/available',
    describeRoute({
      summary: 'Get Available Departments by Unit Id',
      operationId: 'get-api-v1-livechat-units-unitId-departments-available',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    departments: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          enabled: Schema.optionalKey(Schema.Boolean),
                          name: Schema.optionalKey(Schema.String),
                          description: Schema.optionalKey(Schema.String),
                          showOnRegistration: Schema.optionalKey(Schema.Boolean),
                          showOnOfflineForm: Schema.optionalKey(Schema.Boolean),
                          requestTagBeforeClosingChat: Schema.optionalKey(Schema.Boolean),
                          email: Schema.optionalKey(Schema.String),
                          chatClosingTags: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          offlineMessageChannelName: Schema.optionalKey(Schema.String),
                          abandonedRoomsCloseCustomMessage: Schema.optionalKey(Schema.String),
                          waitingQueueMessage: Schema.optionalKey(Schema.String),
                          departmentsAllowedToForward: Schema.optionalKey(
                            Schema.Array(Schema.Struct({})),
                          ),
                          fallbackForwardDepartment: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          numAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          type: Schema.optionalKey(Schema.String),
                          ancestors: Schema.optionalKey(Schema.Array(Schema.String)),
                          parentId: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    departments: [
                      {
                        _id: '64181a0728384134ed600dcc',
                        enabled: false,
                        name: 'Missing Money',
                        description: '',
                        showOnRegistration: false,
                        showOnOfflineForm: false,
                        requestTagBeforeClosingChat: false,
                        email: 'test@test.com',
                        chatClosingTags: [],
                        offlineMessageChannelName: 'Livestream',
                        abandonedRoomsCloseCustomMessage: '',
                        waitingQueueMessage: '',
                        departmentsAllowedToForward: [],
                        fallbackForwardDepartment: '',
                        _updatedAt: '2023-11-29T12:48:03.843Z',
                        numAgents: 3,
                        type: 'd',
                        ancestors: ['6567236571f856761e61c9a2'],
                        parentId: '6567236571f856761e61c9a2',
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`',
      tags: ['Omnichannel Units'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ unitId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          text: Schema.optionalKey(Schema.String),
          onlyMyDepartments: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/units/:unitId/departments',
    describeRoute({
      summary: 'Get Departments by Unit ID',
      operationId: 'get-api-v1-livechat-units-unitId-departments',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    departments: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          enabled: Schema.optionalKey(Schema.Boolean),
                          name: Schema.optionalKey(Schema.String),
                          description: Schema.optionalKey(Schema.String),
                          showOnRegistration: Schema.optionalKey(Schema.Boolean),
                          showOnOfflineForm: Schema.optionalKey(Schema.Boolean),
                          requestTagBeforeClosingChat: Schema.optionalKey(Schema.Boolean),
                          email: Schema.optionalKey(Schema.String),
                          chatClosingTags: Schema.optionalKey(Schema.Array(Schema.String)),
                          offlineMessageChannelName: Schema.optionalKey(Schema.String),
                          maxNumberSimultaneousChat: Schema.optionalKey(Schema.String),
                          visitorInactivityTimeoutInSeconds: Schema.optionalKey(Schema.String),
                          abandonedRoomsCloseCustomMessage: Schema.optionalKey(Schema.String),
                          waitingQueueMessage: Schema.optionalKey(Schema.String),
                          departmentsAllowedToForward: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          numAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          ancestors: Schema.optionalKey(Schema.Array(Schema.String)),
                          parentId: Schema.optionalKey(Schema.String),
                          fallbackForwardDepartment: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    departments: [
                      {
                        _id: 'MfvRXBwEWY6tTwqFh',
                        enabled: true,
                        name: 'C',
                        description: 'test dept',
                        showOnRegistration: true,
                        showOnOfflineForm: true,
                        requestTagBeforeClosingChat: true,
                        email: 'C@test.com',
                        chatClosingTags: ['please add a tag'],
                        offlineMessageChannelName: '',
                        maxNumberSimultaneousChat: '2',
                        visitorInactivityTimeoutInSeconds: '0',
                        abandonedRoomsCloseCustomMessage: 'closed',
                        waitingQueueMessage: 'please wait!',
                        departmentsAllowedToForward: '',
                        _updatedAt: '2022-12-14T14:44:51.923Z',
                        numAgents: 5,
                        ancestors: ['TGjc7wN84KxQup9cF'],
                        parentId: 'TGjc7wN84KxQup9cF',
                        fallbackForwardDepartment: 'KgCzEB2gWngKp9JF3',
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-units`',
      tags: ['Omnichannel Units'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ unitId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-status',
    describeRoute({
      tags: ['Reports'],
      summary: 'Get Conversations by Status',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nView the metrics of omnichannel conversations in your workspace during a selected time range based on their status: **Open**, **Queued**, **On Hold**, or **Closed**.\n\nPermission required: `view-livechat-reports`\n\n### Changelog\n| Version      | Description |\n| -----------  | ------------|\n|6.4.0         | Added       |',
      operationId: 'get-api-v1-livechat-analytics-dashboards-conversations-by-status',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          label: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    total: 25,
                    data: [
                      { label: 'Closed', value: 24 },
                      { label: 'Open', value: 1 },
                      { label: 'Queued', value: 0 },
                      { label: 'On_Hold', value: 0 },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-department',
    describeRoute({
      tags: ['Reports'],
      summary: 'Get Conversations by Departments',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\n\nView the metrics of omnichannel conversations in your workspace during a selected time range based on their departments.\n\nPermission required: `view-livechat-reports`\n\n### Changelog\n| Version      | Description |\n| -----------  | ------------|\n|6.4.0         | Added       |',
      operationId: 'get-api-v1-livechat-analytics-dashboards-conversations-by-department',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          label: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                    unspecified: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    total: 18,
                    data: [
                      { label: 'TestQueue', value: 1 },
                      { label: 'TestBH', value: 1 },
                      { label: 'Missing', value: 16 },
                    ],
                    unspecified: 43,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-tags',
    describeRoute({
      tags: ['Reports'],
      summary: 'Get Conversations by Tags',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nView the metrics of omnichannel conversations in your workspace during a selected time range based on their tags.\n\nPermission required: `view-livechat-reports`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.4.0         | Added       |',
      operationId: 'get-api-v1-livechat-analytics-dashboards-conversations-by-tags',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          label: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                    unspecified: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    total: 5,
                    data: [
                      { label: 'tech', value: 1 },
                      { label: 'solved', value: 1 },
                      { label: 'self', value: 1 },
                      { label: 'testtags', value: 2 },
                    ],
                    unspecified: 55,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-agent',
    describeRoute({
      tags: ['Reports'],
      summary: 'Get Conversation by Agents',
      description:
        '\n<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nView the metrics of omnichannel conversations in your workspace during a selected time range based on the agents in your workspace.\n\nPermission required: `view-livechat-reports`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.4.0         | Added       |',
      operationId: 'get-api-v1-livechat-analytics-dashboards-conversations-by-agent',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          label: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                    unspecified: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    total: 51,
                    data: [
                      { label: '9iN96PXnDK7XAYESA', value: 4 },
                      { label: 'Dialog Bot', value: 1 },
                      { label: 'Jane Kim', value: 15 },
                      { label: 'Baek Kim', value: 1 },
                      { label: 'agent5', value: 5 },
                      { label: 'Rod', value: 5 },
                      { label: 'User One', value: 6 },
                      { label: 'oDCQTTquRFJWZtFxY', value: 1 },
                      { label: 'sDNa65jXv4JaiGKQP', value: 1 },
                      { label: 'testC', value: 12 },
                    ],
                    unspecified: 9,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/analytics/dashboards/conversations-by-source',
    describeRoute({
      summary: 'Get Conversations By Source',
      tags: ['Reports'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          label: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    total: 19,
                    data: [
                      { label: 'widget', value: 18 },
                      { label: 'twilio', value: 1 },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': StartendErrorResponse,
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-livechat-analytics-dashboards-conversations-by-source',
      description:
        '\n<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nUse this endpoint to view the list of sources of Omnichannel conversation during the specified time range. Permission required: `view-livechat-reports`\'',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.annotate({ jsonSchemaExamples: ['2025-06-01'] }),
          end: Schema.String.annotate({ jsonSchemaExamples: ['2025-12-01'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/sla',
    describeRoute({
      tags: ['SLA Policies'],
      summary: 'Get List of SLA Policies',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
      operationId: 'get-api-v1-livechat-sla',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    sla: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          description: Schema.optionalKey(Schema.String),
                          dueTimeInMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          _updatedAt: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    sla: [
                      {
                        _id: '641daf3d7718f90c810429c8',
                        name: 'Minimal',
                        description: '2m UI creat',
                        dueTimeInMinutes: 2,
                        _updatedAt: '2023-03-24T14:10:05.063Z',
                      },
                      {
                        _id: '6417f67528384134ed600dc6',
                        name: 'Try',
                        description: 'Based on 1 min',
                        dueTimeInMinutes: 1,
                        _updatedAt: '2023-03-20T06:00:21.736Z',
                      },
                    ],
                    count: 2,
                    offset: 0,
                    total: 2,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/sla',
    describeRoute({
      tags: ['SLA Policies'],
      summary: 'Create SLA Policy',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-sla`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
      operationId: 'post-api-v1-livechat-sla',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    sla: Schema.optionalKey(
                      Schema.Struct({
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        dueTimeInMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        _id: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    sla: {
                      name: 'Optimum',
                      description: 'Optimum SLA',
                      dueTimeInMinutes: 4,
                      _id: '641db89a7718f90c810429cc',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'name' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: "must have required property 'dueTimeInMinutes' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the SLA policy.' }),
          description: Schema.String.annotate({ description: 'The SLA description.' }),
          dueTimeInMinutes: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The SLA due time.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/sla/:slaId',
    describeRoute({
      tags: ['SLA Policies'],
      summary: 'Get an SLA',
      operationId: 'get-api-v1-livechat-sla-slaId',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet details of a specific SLA policy.\n\nAt least one of the following permissions is required:\n  * `manage-livechat-sla`\n  * `view-l-room`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    description: Schema.optionalKey(Schema.String),
                    dueTimeInMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    _updatedAt: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    _id: '641daf3d7718f90c810429c8',
                    name: 'Minimal',
                    description: '2m UI creat',
                    dueTimeInMinutes: 2,
                    _updatedAt: '2023-03-24T14:10:05.063Z',
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slaId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/sla/:slaId',
    describeRoute({
      tags: ['SLA Policies'],
      summary: 'Update an SLA',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\n\nUpdate an existing SLA policy.\n\nPermission required: `manage-livechat-sla`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
      operationId: 'put-api-v1-livechat-sla-slaId',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    sla: Schema.optionalKey(
                      Schema.Struct({
                        name: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        dueTimeInMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        _id: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    sla: {
                      name: 'Minimal updated',
                      description: 'Minimal SLA updated',
                      dueTimeInMinutes: 7,
                      _updatedAt: '2023-03-24T16:31:34.712Z',
                      _id: '641daf3d7718f90c810429c8',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'name' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: "must have required property 'dueTimeInMinutes' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slaId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/sla/:slaId',
    describeRoute({
      tags: ['SLA Policies'],
      summary: 'Delete an SLA',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nPermission required: `manage-livechat-sla`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.0.0         | Added       |',
      operationId: 'delete-api-v1-livechat-sla-slaId',
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slaId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/visitor',
    describeRoute({
      summary: 'Register Livechat Visitor',
      operationId: 'post-api-v1-livechat-visitor',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    visitor: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        username: Schema.optionalKey(Schema.String),
                        status: Schema.optionalKey(Schema.String),
                        ts: Schema.optionalKey(Schema.String),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        phone: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ phoneNumber: Schema.optionalKey(Schema.String) }),
                          ),
                        ),
                        token: Schema.optionalKey(Schema.String),
                        visitorEmails: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ address: Schema.optionalKey(Schema.String) }),
                          ),
                        ),
                        department: Schema.optionalKey(Schema.String),
                        externalIds: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              appId: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'ID of the omnichannel app that registered this identifier.',
                                }),
                              ),
                              entityId: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'External identifier value (e.g. Meta BSUID).',
                                }),
                              ),
                              metadata: Schema.optionalKey(
                                Schema.Unknown.annotate({
                                  description:
                                    'Optional app-specific metadata (e.g. WhatsApp username).',
                                }),
                              ),
                            }),
                          ).annotate({
                            description:
                              "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
                          }),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    visitor: {
                      _id: '6a22b1765528fa64dd29de70',
                      username: 'guest-10',
                      status: 'online',
                      ts: '2026-06-05T11:22:30.664Z',
                      _updatedAt: '2026-06-05T11:22:30.665Z',
                      name: 'Postman Test Visitor',
                      phone: [{ phoneNumber: '+15551234567' }],
                      token: 'test-token-12345',
                      visitorEmails: [{ address: 'postman-test@example.com' }],
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'token' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: 'must NOT have additional properties [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
      },
      description:
        "Register a visitor's information before creating a new Omnichannel room. You can set basic information such as name, phone, custom fields, and the initial department.\n\nThe response may include `externalIds` when the visitor has been linked to an external system by an omnichannel app. This field cannot be set through this endpoint's request body.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown top-level body fields return `400`. Validation error messages changed. |\n| 8.4.0   | Added `externalIds` field to the visitor response. |",
      tags: ['Omnichannel Visitors'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          visitor: Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({ description: "The visitor's name." }),
            ),
            email: Schema.optionalKey(
              Schema.String.annotate({ description: "The visitor's email." }),
            ),
            department: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The department that the visitor wants to register to.',
              }),
            ),
            token: Schema.String.annotate({
              description: 'Enter a random unique string as the visitor token.',
            }),
            phone: Schema.optionalKey(
              Schema.String.annotate({ description: "The visitor's phone number." }),
            ),
            username: Schema.optionalKey(
              Schema.String.annotate({ description: "The agent's username." }),
            ),
            customFields: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  key: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['address'] }),
                  ),
                  value: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Rocket.Chat street'] }),
                  ),
                  overwrite: Schema.optionalKey(Schema.Boolean),
                }),
              ).annotate({
                description:
                  'Enter the custom field key, value, and whether you want to overwrite this information.',
              }),
            ),
          }).annotate({ description: 'Enter the body parameters in the `visitor` object.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitor/:token',
    describeRoute({
      summary: 'Get Visitor Information',
      operationId: 'get-api-v1-livechat-visitor-token',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    visitor: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        username: Schema.optionalKey(Schema.String),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        token: Schema.optionalKey(Schema.String),
                        phone: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ phoneNumber: Schema.optionalKey(Schema.String) }),
                          ),
                        ),
                        visitorEmails: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ address: Schema.optionalKey(Schema.String) }),
                          ),
                        ),
                        name: Schema.optionalKey(Schema.String),
                        livechatData: Schema.optionalKey(
                          Schema.Struct({ address: Schema.optionalKey(Schema.String) }),
                        ),
                        externalIds: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              appId: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'ID of the omnichannel app that registered this identifier.',
                                }),
                              ),
                              entityId: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'External identifier value (e.g. Meta BSUID).',
                                }),
                              ),
                              metadata: Schema.optionalKey(
                                Schema.Unknown.annotate({
                                  description:
                                    'Optional app-specific metadata (e.g. WhatsApp username).',
                                }),
                              ),
                            }),
                          ).annotate({
                            description:
                              "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
                          }),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    visitor: {
                      _id: '6a22b1765528fa64dd29de70',
                      username: 'guest-10',
                      _updatedAt: '2026-06-05T11:22:30.665Z',
                      token: 'test-token-12345',
                      phone: [{ phoneNumber: '+15551234567' }],
                      visitorEmails: [{ address: 'postman-test@example.com' }],
                      name: 'Postman Test Visitor',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
      },
      description:
        'Get the details of a specific visitor.\n\nThe response may include `externalIds` when the visitor has been linked to an external system by an omnichannel app.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.4.0   | Added `externalIds` field to the visitor response. |',
      tags: ['Omnichannel Visitors'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/visitor/:token',
    describeRoute({
      summary: 'Delete Visitor',
      tags: ['Omnichannel Visitors'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    visitor: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        ts: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    visitor: { _id: '47Dajwh9DjpnTAugW', ts: '2021-07-18T13:28:38.962Z' },
                    success: true,
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'delete-api-v1-livechat-visitor-token',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.info',
    describeRoute({
      summary: 'Get Visitor Information by ID',
      operationId: 'get-api-v1-livechat-visitor.info',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    visitor: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        username: Schema.optionalKey(Schema.String),
                        status: Schema.optionalKey(Schema.String),
                        ts: Schema.optionalKey(Schema.String),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        phone: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ phoneNumber: Schema.optionalKey(Schema.String) }),
                          ),
                        ),
                        visitorEmails: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({ address: Schema.optionalKey(Schema.String) }),
                          ),
                        ),
                        department: Schema.optionalKey(Schema.String),
                        externalIds: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              appId: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'ID of the omnichannel app that registered this identifier.',
                                }),
                              ),
                              entityId: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'External identifier value (e.g. Meta BSUID).',
                                }),
                              ),
                              metadata: Schema.optionalKey(
                                Schema.Unknown.annotate({
                                  description:
                                    'Optional app-specific metadata (e.g. WhatsApp username).',
                                }),
                              ),
                            }),
                          ).annotate({
                            description:
                              "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
                          }),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    visitor: {
                      _id: '6a22b1765528fa64dd29de70',
                      username: 'guest-10',
                      status: 'online',
                      ts: '2026-06-05T11:22:30.664Z',
                      _updatedAt: '2026-06-05T11:22:30.665Z',
                      name: 'Postman Test Visitor',
                      phone: [{ phoneNumber: '+15551234567' }],
                      visitorEmails: [{ address: 'postman-test@example.com' }],
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'visitorId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': { value: { success: false, error: 'visitor-not-found' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
      description:
        "Retrieve information for a Livechat visitor by ID.\n\nPermission required: `view-l-room`\n\nThe response does not include the visitor `token`. To obtain a token, register or update the visitor using <a href='https://developer.rocket.chat/apidocs/register-a-new-livechat-visitor' target='_blank'>Register a New Livechat Visitor</a>, which returns the token in the response.\n\nThe response may include `externalIds` when the visitor has been linked to an external system by an omnichannel app (e.g. WhatsApp BSUID). This field cannot be set through REST registration endpoints.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.5.0   | The `token` field is no longer returned in the response. Retrieve the token from the visitor registration endpoint instead. |\n| 8.4.0   | Added `externalIds` field to the visitor response. |",
      tags: ['Omnichannel Visitors'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ visitorId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitor/:token/room',
    describeRoute({
      summary: 'Get Open Conversation of a Visitor',
      tags: ['Omnichannel Visitors'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    rooms: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          t: Schema.optionalKey(Schema.String),
                          cl: Schema.optionalKey(Schema.Boolean),
                          servedBy: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              ts: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    rooms: [
                      {
                        _id: 'D2hej3mmvkwyB4HR6',
                        t: 'l',
                        cl: false,
                        servedBy: {
                          _id: 'XycfA5CetCPuEjqxw',
                          username: 'kim.jane',
                          ts: '2021-07-18T11:50:38.822Z',
                        },
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-livechat-visitor-token-room',
      description: 'Retrieve open conversations associated with a particular visitor.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.search',
    describeRoute({
      summary: 'Search Visitors by Term',
      tags: ['Omnichannel Visitors'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    visitors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          username: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          visitorEmails: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({ address: Schema.optionalKey(Schema.String) }),
                            ),
                          ),
                          lastChat: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              ts: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    visitors: [
                      {
                        _id: '6410749f28384134ed600ce4',
                        username: 'guest-14',
                        name: 'James',
                        visitorEmails: [{ address: 'pilebe6631@kaudat.com' }],
                        lastChat: { _id: 'eJ5ZzeT2XkLtcBkMM', ts: '2023-03-14T13:21:02.239Z' },
                      },
                      {
                        _id: '63db8d4990fe6eda42ad429a',
                        username: 'guest-3',
                        name: 'James',
                        visitorEmails: [{ address: 'f.r@rocket.chat' }],
                        lastChat: { _id: '82htiMFZLCtvRFqZi', ts: '2023-02-06T12:34:53.392Z' },
                      },
                    ],
                    count: 2,
                    offset: 0,
                    total: 2,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'term' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-livechat-visitors-search',
      description: 'Search Livechat visitors using a specific term.',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          term: Schema.String,
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.pagesVisited/:roomId',
    describeRoute({
      summary: 'Get Pages Visited by Livechat Visitor',
      tags: ['Omnichannel Visitors'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    pages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          t: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          msg: Schema.optionalKey(Schema.String),
                          u: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          groupable: Schema.optionalKey(Schema.Boolean),
                          navigation: Schema.optionalKey(
                            Schema.Struct({
                              page: Schema.optionalKey(
                                Schema.Struct({
                                  change: Schema.optionalKey(Schema.String),
                                  title: Schema.optionalKey(Schema.String),
                                  location: Schema.optionalKey(
                                    Schema.Struct({ href: Schema.optionalKey(Schema.String) }),
                                  ),
                                }),
                              ),
                              token: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          expireAt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    pages: [
                      {
                        _id: '6523fbf5a2f73c7460e18d60',
                        t: 'livechat_navigation_history',
                        ts: '2023-10-09T13:11:17.968Z',
                        msg: 'Document - https://s3.amazonaws.com/uploads.use1.cloud.rocket.cht.html%22',
                        u: { _id: 'rocket.cat', username: 'rocket.cat', name: 'Rocket.Cat' },
                        groupable: false,
                        navigation: {
                          page: {
                            change: 'url',
                            title: 'Document',
                            location: {
                              href: 'https://s3.amazonaws.com/uploads.use1.cloud.rocket.cht.html%22',
                            },
                          },
                          token: '54fc5544030bcecda053311cb6b98920bdf953f242c12',
                        },
                        expireAt: 1699449077968,
                        _updatedAt: '2023-10-09T13:12:00.608Z',
                        rid: 'MmGnqizEa8pvc9LRg',
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-livechat-visitors.pagesVisited-roomId',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.chatHistory/room/:roomId/visitor/:visitorId',
    describeRoute({
      summary: 'Get Livechat Visitor Chat History',
      tags: ['Omnichannel Visitors'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    history: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          lm: Schema.optionalKey(Schema.String),
                          fname: Schema.optionalKey(Schema.String),
                          t: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          departmentId: Schema.optionalKey(Schema.String),
                          v: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              status: Schema.optionalKey(Schema.String),
                              lastMessageTs: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          cl: Schema.optionalKey(Schema.Boolean),
                          open: Schema.optionalKey(Schema.Boolean),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          departmentAncestors: Schema.optionalKey(Schema.Array(Schema.String)),
                          lastMessage: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              rid: Schema.optionalKey(Schema.String),
                              msg: Schema.optionalKey(Schema.String),
                              alias: Schema.optionalKey(Schema.String),
                              ts: Schema.optionalKey(Schema.String),
                              u: Schema.optionalKey(
                                Schema.Struct({
                                  _id: Schema.optionalKey(Schema.String),
                                  username: Schema.optionalKey(Schema.String),
                                  name: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              unread: Schema.optionalKey(Schema.Boolean),
                              _updatedAt: Schema.optionalKey(Schema.String),
                              urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              md: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    type: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(
                                      Schema.Array(
                                        Schema.Struct({
                                          type: Schema.optionalKey(Schema.String),
                                          value: Schema.optionalKey(Schema.String),
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              newRoom: Schema.optionalKey(Schema.Boolean),
                              showConnecting: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                          metrics: Schema.optionalKey(
                            Schema.Struct({
                              reaction: Schema.optionalKey(
                                Schema.Struct({
                                  fd: Schema.optionalKey(Schema.String),
                                  ft: Schema.optionalKey(Schema.Number),
                                  tt: Schema.optionalKey(Schema.Number),
                                }),
                              ),
                              response: Schema.optionalKey(
                                Schema.Struct({
                                  avg: Schema.optionalKey(Schema.Number),
                                  fd: Schema.optionalKey(Schema.String),
                                  ft: Schema.optionalKey(Schema.Number),
                                  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  tt: Schema.optionalKey(Schema.Number),
                                }),
                              ),
                              v: Schema.optionalKey(
                                Schema.Struct({ lq: Schema.optionalKey(Schema.String) }),
                              ),
                            }),
                          ),
                          waitingResponse: Schema.optionalKey(Schema.Boolean),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    history: [
                      {
                        _id: 'hhMKhHnnbY79mGs9K',
                        msgs: 2,
                        usersCount: 1,
                        lm: '2021-07-22T17:17:04.937Z',
                        fname: 'Maria',
                        t: 'l',
                        ts: '2021-07-22T17:17:04.216Z',
                        departmentId: 'CAJioQNAvLnYWTy8i',
                        v: {
                          _id: 'QyBAKC5Wc8tcv6cco',
                          username: 'guest-537',
                          status: 'online',
                          lastMessageTs: '2021-07-22T17:17:04.937Z',
                        },
                        cl: false,
                        open: true,
                        _updatedAt: '2021-07-22T17:17:05.078Z',
                        departmentAncestors: ['sriw2wmP2Zz2pPrre'],
                        lastMessage: {
                          _id: 'YfrxZ6gmaYLpPTxFP',
                          rid: 'hhMKhHnnbY79mGs9K',
                          msg: 'hi',
                          alias: 'Maria',
                          ts: '2021-07-22T17:17:04.937Z',
                          u: { _id: 'QyBAKC5Wc8tcv6cco', username: 'guest-537', name: 'Maria' },
                          unread: true,
                          _updatedAt: '2021-07-22T17:17:05.044Z',
                          urls: [],
                          mentions: [],
                          channels: [],
                          md: [{ type: 'PARAGRAPH', value: [{ type: 'PLAIN_TEXT', value: 'hi' }] }],
                          newRoom: false,
                          showConnecting: true,
                        },
                        metrics: {
                          reaction: { fd: '2021-07-22T17:17:04.449Z', ft: 0.233, tt: 0.233 },
                          response: {
                            avg: 0.233,
                            fd: '2021-07-22T17:17:04.449Z',
                            ft: 0.233,
                            total: 1,
                            tt: 0.233,
                          },
                          v: { lq: '2021-07-22T17:17:04.937Z' },
                        },
                        waitingResponse: true,
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-livechat-visitors.chatHistory-room-roomId-visitor-visitorId',
      description:
        'Get the chat history of a Livechat visitor. The response does not include the visitor `token` in the `v` and `lastMessage` objects.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Removed the visitor `token` from `v` and `lastMessage`. |',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String, visitorId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.searchChats/room/:roomId/visitor/:visitorId',
    describeRoute({
      summary: 'Search Visitor Chat',
      tags: ['Omnichannel Visitors'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    history: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          fname: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          v: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              status: Schema.optionalKey(Schema.String),
                              lastMessageTs: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    history: [
                      {
                        _id: 'hhMKhHnnbY79mGs9K',
                        msgs: 2,
                        fname: 'Maria',
                        ts: '2021-07-22T17:17:04.216Z',
                        v: {
                          _id: 'QyBAKC5Wc8tcv6cco',
                          username: 'guest-537',
                          status: 'online',
                          lastMessageTs: '2021-07-22T17:17:04.937Z',
                        },
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-livechat-visitors.searchChats-room-roomId-visitor-visitorId',
      description:
        'Get the Livechat chats for a visitor. Set `closedChatsOnly` to `true` to return closed chats, and `servedChatsOnly` to `true` to return chats joined by an agent.\n\nThe response omits the visitor `token` from `v` and from `closingMessage`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Removed the visitor `token` from `v` and `closingMessage`. |',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String, visitorId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
          searchText: Schema.optionalKey(Schema.String),
          closedChatsOnly: Schema.optionalKey(Schema.String),
          servedChatsOnly: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/visitors.autocomplete',
    describeRoute({
      summary: 'Autocomplete Visitors',
      tags: ['Omnichannel Visitors'],
      description:
        'Search for visitors by name.\n\nPermission required: `view-l-room`\n\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `conditions` field from the `selector` parameter.       |\n| 8.8.0   | Deprecated the `conditions` field in the `selector` parameter. |',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    items: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          username: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          custom_name: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    items: [
                      {
                        _id: '6400be90fa0ed7dd90509300',
                        username: 'guest-5',
                        name: 'Jane',
                        custom_name: 'guest-5 - An agent',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'selector' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-livechat-visitors.autocomplete',
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ selector: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/visitor.status',
    describeRoute({
      summary: "Set Visitor's Status",
      description:
        "Update an Omnichannel visitor's status in their conversations. The new status appears on all of the visitor's conversations, including conversations waiting in the queue. The status saved on the visitor's record doesn't change.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Unknown top-level body fields return `400`. Validation error messages changed. |\n| 0.74.0  | Added       |",
      operationId: 'post-api-v1-livechat-visitors.status',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    token: Schema.optionalKey(Schema.String),
                    status: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: { token: '54fc5544030bcecda0533', status: 'busy', success: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing Token': {
                  value: {
                    success: false,
                    error: "must have required property 'token' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Missing Status': {
                  value: {
                    success: false,
                    error: "must have required property 'status' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Invalid Visitor Token': {
                  value: { success: false, error: '[invalid-token]', errorType: 'invalid-token' },
                },
                'Invalid Field Type': {
                  value: {
                    success: false,
                    error: 'must be string [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
                'Unknown Body Property': {
                  value: {
                    success: false,
                    error: 'must NOT have additional properties [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
      },
      tags: ['Omnichannel Visitors'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({
            description: 'The visitor token.',
            jsonSchemaExamples: ['54fc5544030bcecda0533'],
          }),
          status: Schema.String.annotate({
            description: "The visitor's new status. Use `online`, `away`, `busy`, or `offline`.",
            jsonSchemaExamples: ['busy'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canned-responses',
    describeRoute({
      tags: ['Canned Responses'],
      summary: 'List All Canned Responses',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet a list of all canned responses in the workspace.\n\nPermissions required:\n- `view-canned-responses`\n- `view-all-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` parameter.       |\n|1.0.0            | Added       |',
      operationId: 'get-api-v1-canned-responses',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    cannedResponses: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          shortcut: Schema.optionalKey(Schema.String),
                          text: Schema.optionalKey(Schema.String),
                          scope: Schema.optionalKey(Schema.String),
                          createdBy: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          _createdAt: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          tags: Schema.optionalKey(Schema.Array(Schema.String)),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    cannedResponses: [
                      {
                        _id: '646c747ca8c3a3ba32d0e2e8',
                        shortcut: 'Denied',
                        text: 'This is an example',
                        scope: 'global',
                        createdBy: { _id: 'rbAXPnMktTFbNpwtJ', username: 'kim.jane' },
                        _createdAt: '2023-05-23T08:08:28.241Z',
                        _updatedAt: '2023-05-23T08:08:28.241Z',
                      },
                      {
                        _id: '646c6ed9a8c3a3ba32d0e2db',
                        shortcut: 'my-new-canned',
                        text: 'This is an example',
                        scope: 'global',
                        tags: ['failed', 'card'],
                        createdBy: { _id: 'rbAXPnMktTFbNpwtJ', username: 'doe.john' },
                        _createdAt: '2023-05-23T07:44:25.912Z',
                        _updatedAt: '2023-05-23T07:44:25.912Z',
                      },
                      {
                        _id: '646c7350a8c3a3ba32d0e2e0',
                        shortcut: 'my-new-canned-',
                        text: 'This is an example',
                        scope: 'hi',
                        tags: ['failed', 'card'],
                        createdBy: { _id: 'rbAXPnMktTFbNpwtJ', username: 'jane.mary' },
                        _createdAt: '2023-05-23T08:03:28.148Z',
                        _updatedAt: '2023-05-23T08:03:28.148Z',
                      },
                    ],
                    count: 3,
                    offset: 0,
                    total: 3,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shortcut: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
          departmentId: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
          createdBy: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canned-responses',
    describeRoute({
      tags: ['Canned Responses'],
      summary: 'Create or Update a Canned Response',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nTo create and update <a href=\'https://docs.rocket.chat/docs/canned-responses\' target=\'_blank\'>canned responses</a>, the following permissions are required:\n* `save-canned-responses`\n* `save-all-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|1.0.0         | Added       |',
      operationId: 'post-api-v1-canned-responses',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'shortcut' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: "must have required property 'scope' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 3': {
                  value: {
                    success: false,
                    error: 'Shortcut provided already exists [error-invalid-shortcut]',
                    errorType: 'error-invalid-shortcut',
                    details: { method: 'saveCannedResponse' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shortcut: Schema.String.annotate({
            description: 'The shortcut to trigger the message snippet.',
          }),
          text: Schema.String.annotate({ description: 'The message snippet.' }),
          scope: Schema.String.annotate({
            description:
              'The scope of the canned response. It can either be global, user or department.',
          }),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The tags for your canned response.',
            }),
          ),
          departmentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The departmentId where the canned response belongs to. It is required if the scope is department.',
            }),
          ),
          _id: Schema.optionalKey(
            Schema.String.annotate({ description: "The canned response's ID." }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canned-responses.get',
    describeRoute({
      tags: ['Canned Responses'],
      summary: 'Get User Canned Responses',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet a list of all canned responses in the workspace that belong to the current user scope.\n\nPermission required: `view-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|1.0.0         | Added       |',
      operationId: 'get-api-v1-canned-responses.get',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    responses: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          shortcut: Schema.optionalKey(Schema.String),
                          text: Schema.optionalKey(Schema.String),
                          scope: Schema.optionalKey(Schema.String),
                          departmentId: Schema.optionalKey(Schema.String),
                          createdBy: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          _createdAt: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    responses: [
                      {
                        _id: '6470086ba8c3a3ba32d0fb1b',
                        shortcut: 'department-checking',
                        text: 'This is check test for departmental canned response',
                        scope: 'global',
                        departmentId: '64181a0728384134ed600dcc',
                        createdBy: { _id: '2tTEqR7ZNMJ4HGGNa', username: 'testroxie' },
                        _createdAt: '2023-05-26T01:16:27.848Z',
                        _updatedAt: '2023-05-26T01:16:27.848Z',
                      },
                      {
                        _id: '647009e1a8c3a3ba32d0fb1f',
                        shortcut: 'admin-checking',
                        text: 'This is check test for departmental canned response',
                        scope: 'department',
                        departmentId: '64181a0728384134ed600dcc',
                        createdBy: { _id: 'rbAXPnMktTFbNpwtJ', username: 'kim.jane' },
                        _createdAt: '2023-05-26T01:22:41.104Z',
                        _updatedAt: '2023-05-26T01:22:41.104Z',
                      },
                      {
                        _id: '647009fba8c3a3ba32d0fb21',
                        shortcut: 'admin-checking3',
                        text: 'This is check test for departmental canned response',
                        scope: 'global',
                        departmentId: '64181a0728384134ed600dcc',
                        createdBy: { _id: 'rbAXPnMktTFbNpwtJ', username: 'doe.john' },
                        _createdAt: '2023-05-26T01:23:07.374Z',
                        _updatedAt: '2023-05-26T01:23:07.374Z',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canned-responses/:_id',
    describeRoute({
      tags: ['Canned Responses'],
      summary: 'Get a Canned Response',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nGet a specific canned response.\n\nPermission required: `view-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.0.0            | Added       |',
      operationId: 'get-api-v1-canned-responses-_id',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    cannedResponse: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        shortcut: Schema.optionalKey(Schema.String),
                        text: Schema.optionalKey(Schema.String),
                        scope: Schema.optionalKey(Schema.String),
                        userId: Schema.optionalKey(Schema.String),
                        createdBy: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        _createdAt: Schema.optionalKey(Schema.String),
                        _updatedAt: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    cannedResponse: {
                      _id: 'EwmbZ9nLSx7kFamYB',
                      shortcut: 'user',
                      text: 'Meu 32423423423423423',
                      scope: 'user',
                      userId: '9L3wuBXKpbAWdfgx8',
                      createdBy: { _id: '9L3wuBXKpbAWdfgx8', username: 'rafael.ferreira' },
                      _createdAt: '2021-05-26T18:59:17.929Z',
                      _updatedAt: '2021-05-26T18:59:17.929Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': PermissionErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/canned-responses/:_id',
    describeRoute({
      summary: 'Delete a Canned Response',
      tags: ['Canned Responses'],
      responses: { '200': TrueSuccessResponse, '401': AuthorizationErrorResponse },
      operationId: 'delete-api-v1-canned-responses-_id',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Enterprise%20tag.svg" alt="Enterprise" style="display: block; margin: auto;"></div>\n\nUse this endpoint to delete a canned response. Permission required: `remove-canned-responses`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.12.0            | Added       |',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/message',
    describeRoute({
      summary: 'Send New Livechat Message',
      operationId: 'post-api-v1-livechat-message',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        rid: Schema.optionalKey(Schema.String),
                        msg: Schema.optionalKey(Schema.String),
                        token: Schema.optionalKey(Schema.String),
                        alias: Schema.optionalKey(Schema.String),
                        ts: Schema.optionalKey(Schema.String),
                        u: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        md: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              type: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    type: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    message: {
                      _id: 'djsajdkscks787',
                      rid: 'hGFwSKA28nRKut3pD',
                      msg: 'Hello World!',
                      token: '54fc5544030bcecda053311cb6b98920bdf953f242c129d7b8065000b1f9b2e9',
                      alias: 'Baek',
                      ts: '2023-10-31T13:14:29.804Z',
                      u: { _id: '6523dc0ba2f73c7460e18d4d', username: 'guest-35', name: 'Baek' },
                      _updatedAt: '2023-10-31T13:14:29.960Z',
                      urls: [],
                      mentions: [],
                      channels: [],
                      md: [
                        {
                          type: 'PARAGRAPH',
                          value: [{ type: 'PLAIN_TEXT', value: 'Hello World!' }],
                        },
                      ],
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'token' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
      },
      description: 'Send a new message in a Livechat room.',
      tags: ['Livechat Messages'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({
            description: 'The visitor token.',
            jsonSchemaExamples: ['iNKE8a6k6cjbqWhWd'],
          }),
          rid: Schema.String.annotate({
            description: 'The room ID.',
            jsonSchemaExamples: ['zRAeTszXor8CCPceB'],
          }),
          msg: Schema.String.annotate({
            description: 'The message to send to the visitor.',
            jsonSchemaExamples: ['Hello World!'],
          }),
          _id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If you do not enter any value, a message ID is automatically generated. If you want to override the message ID in the database with your own, enter a random unique string.',
              jsonSchemaExamples: ['abcdje928390'],
            }),
          ),
          agent: Schema.optionalKey(
            Schema.Struct({
              agentId: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }).annotate({
              description:
                'Enter the ID and the username of the agent to whom you want to send the message.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/messages',
    describeRoute({
      summary: 'Send Array of Messages',
      operationId: 'post-api-v1-livechat-messages',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          username: Schema.optionalKey(Schema.String),
                          msg: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    messages: [
                      { username: 'guest-35', msg: 'test', ts: '2023-10-31T08:41:29.724Z' },
                      { username: 'guest-35', msg: 'hello', ts: '2023-10-31T08:41:29.725Z' },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'visitor' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      description: 'Send an array of messsages in a Livechat room.',
      tags: ['Livechat Messages'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          visitor: Schema.Struct({ token: Schema.optionalKey(Schema.String) }).annotate({
            description: 'The vistor token.',
          }),
          messages: Schema.Array(
            Schema.Struct({ msg: Schema.optionalKey(Schema.String) }),
          ).annotate({ description: 'The array of messages.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/message/:_id',
    describeRoute({
      summary: 'Get a Livechat Message',
      operationId: 'get-api-v1-livechat-message-_id',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        rid: Schema.optionalKey(Schema.String),
                        msg: Schema.optionalKey(Schema.String),
                        token: Schema.optionalKey(Schema.String),
                        alias: Schema.optionalKey(Schema.String),
                        ts: Schema.optionalKey(Schema.String),
                        u: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        unread: Schema.optionalKey(Schema.Boolean),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        md: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              type: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    type: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    message: {
                      _id: 'AgRFdj96mbHDPrTHq',
                      rid: 'mmqCzYgiL8fzRYfuY',
                      msg: 'hi',
                      token: '8s7e9ony6ctl27e1qf8kue',
                      alias: 'Mary',
                      ts: '2021-07-13T16:20:26.672Z',
                      u: { _id: '47Dajwh9DjpnTAugW', username: 'guest-165', name: 'Mary' },
                      unread: true,
                      _updatedAt: '2021-07-13T16:20:26.776Z',
                      urls: [],
                      mentions: [],
                      channels: [],
                      md: [{ type: 'PARAGRAPH', value: [{ type: 'PLAIN_TEXT', value: 'hi' }] }],
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'rid' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: "must have required property 'token' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
      },
      description: 'Retrieve specific livechat message information.',
      tags: ['Livechat Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, rid: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/livechat/message/:_id',
    describeRoute({
      summary: 'Update Livechat Message',
      operationId: 'put-api-v1-livechat-message-_id',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        msg: Schema.optionalKey(Schema.String),
                        u: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        ls: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    message: {
                      _id: 'ZKWP8LfGnRHQ3ozWa',
                      msg: 'editing livechat message..',
                      u: {
                        _id: 'YgEoq2djbGdjjZnsL',
                        username: 'guest-4',
                        name: 'Livechat Visitor',
                      },
                      ls: '2018-09-14T13:31:33.201Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
      },
      tags: ['Livechat Messages'],
      description: 'Update a specific livechat message.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The visitor token.',
              jsonSchemaExamples: ['iNKE8a6k6cjbqWhWd'],
            }),
          ),
          rid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The room ID.',
              jsonSchemaExamples: ['zRAeTszXor8CCPceB'],
            }),
          ),
          msg: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The updated message that you want to send.',
              jsonSchemaExamples: ['editing a livechat message...'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/livechat/message/:_id',
    describeRoute({
      summary: 'Delete Livechat Message',
      tags: ['Livechat Messages'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        ls: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    message: { _id: 'ZKWP8LfGnRHQ3ozWa', ls: '2018-09-14T13:31:33.279Z' },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'token' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'delete-api-v1-livechat-message-_id',
      description:
        'Remove a specific livechat message. You can only delete your messages if the **Allow Message Deleting** setting is enabled in the Rocket.Chat workspace.\n',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({ description: 'The visitor token.' }),
          rid: Schema.String.annotate({ description: 'The room ID.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/messages.history/:rid',
    describeRoute({
      summary: 'Get Livechat Message History',
      operationId: 'get-api-v1-livechat-messages.history-rid',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          msg: Schema.optionalKey(Schema.String),
                          token: Schema.optionalKey(Schema.String),
                          alias: Schema.optionalKey(Schema.String),
                          ls: Schema.optionalKey(Schema.String),
                          u: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          editedAt: Schema.optionalKey(Schema.String),
                          editedBy: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    messages: [
                      {
                        _id: 'ZKWP8LfGnRHQ3ozWa',
                        rid: 'KuACMJ5MpN6SfAFWg',
                        msg: 'editing livechat message..',
                        token: 'iNKE8a6k6cjbqWhWd',
                        alias: 'Livechat Visitor',
                        ls: '2018-09-14T13:31:33.201Z',
                        u: {
                          _id: 'YgEoq2djbGdjjZnsL',
                          username: 'guest-4',
                          name: 'Livechat Visitor',
                        },
                        mentions: [],
                        channels: [],
                        _updatedAt: '2018-09-14T13:31:33.222Z',
                        editedAt: '2018-09-14T13:31:33.219Z',
                        editedBy: { _id: 'YgEoq2djbGdjjZnsL', username: 'guest-4' },
                        urls: [],
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'token' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
      },
      description: 'Get the entire message history of a conversation.',
      tags: ['Livechat Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          ls: Schema.optionalKey(Schema.Unknown),
          end: Schema.optionalKey(Schema.Unknown),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/offline.message',
    describeRoute({
      summary: 'Send Offline Livechat Message',
      operationId: 'post-api-v1-livechat-offline.message',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: { message: 'Livechat offline message sent', success: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'name' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
      },
      description:
        'Send the offline message when no agent is available to attend the omnichannel conversation.',
      tags: ['Livechat Messages'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Message name.' }),
          email: Schema.String.annotate({ description: 'The visitor email.' }),
          message: Schema.String.annotate({ description: 'Message text.' }),
          department: Schema.String.annotate({ description: 'The department name.' }),
          host: Schema.String.annotate({ description: 'The username of the agent.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/livechat/:rid/messages',
    describeRoute({
      summary: 'Get Livechat Messages',
      tags: ['Livechat Messages'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          msg: Schema.optionalKey(Schema.String),
                          groupable: Schema.optionalKey(Schema.Boolean),
                          file: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                              type: Schema.optionalKey(Schema.String),
                              size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              format: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          files: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                _id: Schema.optionalKey(Schema.String),
                                name: Schema.optionalKey(Schema.String),
                                type: Schema.optionalKey(Schema.String),
                                size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                format: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          ),
                          attachments: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                title: Schema.optionalKey(Schema.String),
                                title_link: Schema.optionalKey(Schema.String),
                                title_link_download: Schema.optionalKey(Schema.Boolean),
                                image_dimensions: Schema.optionalKey(
                                  Schema.Struct({
                                    width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                    height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  }),
                                ),
                                image_preview: Schema.optionalKey(Schema.String),
                                image_url: Schema.optionalKey(Schema.String),
                                image_type: Schema.optionalKey(Schema.String),
                                image_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                type: Schema.optionalKey(Schema.String),
                                description: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          ),
                          u: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          md: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                type: Schema.optionalKey(Schema.String),
                                value: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      type: Schema.optionalKey(Schema.String),
                                      value: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                          ),
                          token: Schema.optionalKey(Schema.String),
                          alias: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    messages: [
                      {
                        _id: 'hmnQoYcnSJp7c9f2v',
                        rid: 'dCBiZX3XPWyPsa6pt',
                        ts: '2025-10-16T11:17:07.068Z',
                        msg: '',
                        groupable: false,
                        file: {
                          _id: '68f0d43201e202fefed836cf',
                          name: 'video-designs (1).png',
                          type: 'image/png',
                          size: 17466,
                          format: 'png',
                        },
                        files: [
                          {
                            _id: '68f0d43201e202fefed836cf',
                            name: 'video-designs (1).png',
                            type: 'image/png',
                            size: 17466,
                            format: 'png',
                          },
                          {
                            _id: '68f0d43301e202fefed836d1',
                            name: 'thumb-video-designs (1).png',
                            type: 'image/png',
                            size: 14848,
                            format: 'png',
                          },
                        ],
                        attachments: [
                          {
                            title: 'video-designs (1).png',
                            title_link:
                              '/file-upload/68f0d43201e202fefed836cf/video-designs%20(1).png',
                            title_link_download: true,
                            image_dimensions: { width: 480, height: 301 },
                            image_preview:
                              '/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAUACADASIAAhEBAxEB/8QAGQABAAMBAQAAAAAAAAAAAAAAAAIDBAUI/8QAHRAAAgIDAAMAAAAAAAAAAAAAAQIAAwQRMQUhIv/EABUBAQEAAAAAAAAAAAAAAAAAAAAB/8QAFxEBAQEBAAAAAAAAAAAAAAAAAAERQf/aAAwDAQACEQMRAD8A8qqCzAKNk8EtbGvW4VNUwsPF17kKXNVquvVO5vt8pdZnpklvpRoHUszqXWNca5rjUKmNg6uvcqYFWIYaI6J0a/KXJnvkhvthrepgusNtrO3WOzFzhLUIiJFIiIH/2Q==',
                            image_url:
                              '/file-upload/68f0d43301e202fefed836d1/video-designs%20(1).png',
                            image_type: 'image/png',
                            image_size: 17466,
                            type: 'file',
                            description: '',
                          },
                        ],
                        u: { _id: 'C38WSSzrGd2NCjzqJ', username: 'test.cat', name: 'Test Cat' },
                        _updatedAt: '2025-11-12T10:24:44.420Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                      },
                      {
                        _id: '6j9hrchZBHwZHpsF2',
                        rid: 'dCBiZX3XPWyPsa6pt',
                        msg: 'hello',
                        ts: '2025-10-16T11:16:58.948Z',
                        u: { _id: 'C38WSSzrGd2NCjzqJ', username: 'test.cat', name: 'Test Cat' },
                        _updatedAt: '2025-11-12T10:24:44.420Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [
                          { type: 'PARAGRAPH', value: [{ type: 'PLAIN_TEXT', value: 'hello' }] },
                        ],
                      },
                      {
                        _id: 'CfD55oXeSvvC3jmZS',
                        rid: 'dCBiZX3XPWyPsa6pt',
                        msg: 'hello',
                        token: '2c9035b72dec31be7e9ccbb3cbd9952394ea41c1517b76c528d403c00a3fccf9',
                        alias: 'swayyy',
                        ts: '2025-10-16T11:16:36.406Z',
                        u: {
                          _id: '68f0d41001e202fefed836af',
                          username: 'guest-49',
                          name: 'swayyy',
                        },
                        _updatedAt: '2025-10-16T11:16:36.447Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [
                          { type: 'PARAGRAPH', value: [{ type: 'PLAIN_TEXT', value: 'hello' }] },
                        ],
                      },
                    ],
                    offset: 0,
                    count: 50,
                    total: 3,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: { 'Example 1': { value: { success: false, error: 'invalid-room' } } },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-livechat-:rid-messages',
      description:
        'View the messages of a specific Livechat room.\n\nPermission required: `view-l-room`',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          count: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.Unknown),
          searchTerm: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/omnichannel/integrations',
    describeRoute({
      summary: 'Set up Omnichannel webhook',
      responses: { '200': TrueSuccessResponse },
      operationId: 'post-api-v1-omnichannel-integrations',
      tags: ['Omnichannel Webhooks'],
      description:
        'Set up a [webhook](https://docs.rocket.chat/docs/webhooks) to easily integrate Omnichannel with your CRM. Permission required: `view-livechat-manager`.',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LivechatWebhookUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The destination webhook URL where the data will be sent.',
            }),
          ),
          LivechatSecretToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A secret token that can be used to verify the webhook.',
            }),
          ),
          LivechatHttpTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The request timeout value',
            }),
          ),
          LivechatWebhookOnStart: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, data is sent to the configured webhook URL each time a new chat starts.',
            }),
          ),
          LivechatWebhookOnClose: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, data is sent to the configured webhook URL each time a chat is closed.',
            }),
          ),
          LivechatWebhookOnChatTaken: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, data is sent to the configured webhook URL each time a chat is taken.',
            }),
          ),
          LivechatWebhookOnChatQueued: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, data is sent to the configured webhook URL each time a chat is queued.',
            }),
          ),
          LivechatWebhookOnForward: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, data is sent to the configured webhook URL each time a chat is forwarded.',
            }),
          ),
          LivechatWebhookOnOfflineMsg: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, data is sent to the configured webhook URL each time offline messages are sent.',
            }),
          ),
          LivechatWebhookOnVisitorMessage: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, data is sent to the configured webhook URL each time a visitor sends a message.',
            }),
          ),
          LivechatWebhookOnAgentMessage: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, data is sent to the configured webhook URL each time an agent sends a message.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/livechat/webhook.test',
    describeRoute({
      summary: 'Test the Webhook Integration',
      tags: ['Omnichannel Webhooks'],
      responses: { '200': TrueSuccessResponse },
      operationId: 'post-api-v1-livechat-webhook.test',
      description:
        'This endpoint sends sample data to test whether the [configured webhook URL](https://docs.rocket.chat/docs/webhooks) is functioning correctly. Permission required: `view-livechat-webhooks`.\n\nThe data you can expect on your webhook for this test follows this format:\n```\n{\n  "type": "LivechatSession",\n  "_id": "fasd6f5a4sd6f8a4sdf",\n  "label": "title",\n  "topic": "asiodojf",\n  "createdAt": "2024-09-18T12:22:02.975Z",\n  "lastMessageAt": "2024-09-18T12:22:02.975Z",\n  "tags": [\n    "tag1",\n    "tag2",\n    "tag3"\n  ],\n  "customFields": {\n    "productId": "123456"\n  },\n  "visitor": {\n    "_id": "",\n    "name": "visitor name",\n    "username": "visitor-username",\n    "department": "department",\n    "email": "email@address.com",\n    "phone": "192873192873",\n    "ip": "123.456.7.89",\n    "browser": "Chrome",\n    "os": "Linux",\n    "customFields": {\n      "customerId": "123456"\n    }\n  },\n  "agent": {\n    "_id": "asdf89as6df8",\n    "username": "agent.username",\n    "name": "Agent Name",\n    "email": "agent@email.com"\n  },\n  "messages": [\n    {\n      "username": "visitor-username",\n      "msg": "message content",\n      "ts": "2024-09-18T12:22:02.975Z"\n    },\n    {\n      "username": "agent.username",\n      "agentId": "asdf89as6df8",\n      "msg": "message content from agent",\n      "ts": "2024-09-18T12:22:02.975Z"\n    }\n  ]\n}\n```',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
