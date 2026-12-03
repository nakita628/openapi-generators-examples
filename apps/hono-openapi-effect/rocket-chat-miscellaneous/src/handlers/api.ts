import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ContactSchema,
  TrueSuccessResponse,
  AuthorizationErrorResponse,
  ForbiddenErrorResponse,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/email-inbox.list',
    describeRoute({
      tags: ['Email Inbox'],
      summary: 'List Email Inbox',
      description:
        'Gets Omnichannel email inbox list.\n\nPermissions required:- `manage-email-inbox`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|3.11.0-rc.0         | Added       |',
      operationId: 'get-api-v1-email-inbox.list',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    emailInboxes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          active: Schema.optionalKey(Schema.Boolean),
                          name: Schema.optionalKey(Schema.String),
                          email: Schema.optionalKey(Schema.String),
                          description: Schema.optionalKey(Schema.String),
                          senderInfo: Schema.optionalKey(Schema.String),
                          department: Schema.optionalKey(Schema.String),
                          smtp: Schema.optionalKey(
                            Schema.Struct({
                              server: Schema.optionalKey(Schema.String),
                              port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              username: Schema.optionalKey(Schema.String),
                              password: Schema.optionalKey(Schema.String),
                              secure: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                          imap: Schema.optionalKey(
                            Schema.Struct({
                              server: Schema.optionalKey(Schema.String),
                              port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              username: Schema.optionalKey(Schema.String),
                              password: Schema.optionalKey(Schema.String),
                              secure: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                          _createdAt: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          _createdBy: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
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
                Success: {
                  value: {
                    emailInboxes: [
                      {
                        _id: '60197e8ff82d6c83b96c53ff',
                        active: false,
                        name: 'Rocket.Chat sample account',
                        email: 'info@rocket.chat',
                        description: '',
                        senderInfo: '',
                        department: 'GgYvrkAF63aeQmsh4',
                        smtp: {
                          server: 'smtp.gmail.com',
                          port: 465,
                          username: 'info@rocket.chat',
                          password: 'kkviepoenakbccwf',
                          secure: true,
                        },
                        imap: {
                          server: 'imap.gmail.com',
                          port: 993,
                          username: 'info@rocket.chat',
                          password: 'kkviepoenakbccwf',
                          secure: true,
                        },
                        _createdAt: '2021-02-02T16:32:15.069Z',
                        _updatedAt: '2021-09-06T17:43:49.257Z',
                        _createdBy: { _id: 'JxemcN9PDCdfzJeZr', username: 'renato.becker' },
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
        '403': ForbiddenErrorResponse,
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
          sort: Schema.optionalKey(Schema.Unknown),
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
  .post(
    '/api/v1/email-inbox',
    describeRoute({
      tags: ['Email Inbox'],
      summary: 'Set Email Inbox',
      description:
        'Configure the Omnichannel email inbox for your server.\n\nPermissions required:- `manage-email-inbox`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0-rc.0         | Added       |',
      operationId: 'post-api-v1-email-inbox',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: { Success: { value: { _id: 'JdVkn_dkOlms_', success: true } } },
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
                Duplicate: {
                  value: {
                    success: false,
                    error:
                      'E11000 duplicate key error index: rocketchat.rocketchat_email_inbox.$email_1 dup key: { : "mdyemail@rocket.chat" }',
                  },
                },
                'Invalid Inbox': { value: { success: false, error: 'error-invalid-email-inbox' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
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
          _id: Schema.optionalKey(Schema.String.annotate({ description: 'Email Id' })),
          name: Schema.String.annotate({ description: 'The name you wish to set for your email.' }),
          email: Schema.String.annotate({ description: 'The email to be used' }),
          active: Schema.Boolean.annotate({
            description: 'Set whether or not the email is active.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description for this entry.' }),
          ),
          senderInfo: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Sender info to be attached on outgoing emails.',
            }),
          ),
          department: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The department to which the email will be available.',
            }),
          ),
          smtp: Schema.Struct({
            password: Schema.optionalKey(Schema.String),
            port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            secure: Schema.optionalKey(Schema.Boolean),
            server: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
          }).annotate({
            description: 'An object with your SMTP credentials to be used for outgoing emails.',
          }),
          imap: Schema.Struct({
            password: Schema.optionalKey(Schema.String),
            port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            secure: Schema.optionalKey(Schema.Boolean),
            server: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
          }).annotate({
            description: 'An object having your IMAP credentials to be used for incomming emails.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/email-inbox/:_id',
    describeRoute({
      tags: ['Email Inbox'],
      summary: 'Get Email Inbox by ID',
      description:
        'Gets Omnichannel email inbox by ID.\n\nPermissions required: `manage-email-inbox`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.3.0       | Not Found Error Added       |\n|3.11.0-rc.0         | Added       |',
      operationId: 'get-api-v1-email-inbox-id',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    active: Schema.optionalKey(Schema.Boolean),
                    name: Schema.optionalKey(Schema.String),
                    email: Schema.optionalKey(Schema.String),
                    description: Schema.optionalKey(Schema.String),
                    senderInfo: Schema.optionalKey(Schema.String),
                    department: Schema.optionalKey(Schema.String),
                    smtp: Schema.optionalKey(
                      Schema.Struct({
                        server: Schema.optionalKey(Schema.String),
                        port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        username: Schema.optionalKey(Schema.String),
                        password: Schema.optionalKey(Schema.String),
                        secure: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    imap: Schema.optionalKey(
                      Schema.Struct({
                        server: Schema.optionalKey(Schema.String),
                        port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        username: Schema.optionalKey(Schema.String),
                        password: Schema.optionalKey(Schema.String),
                        secure: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    _createdAt: Schema.optionalKey(Schema.String),
                    _updatedAt: Schema.optionalKey(Schema.String),
                    _createdBy: Schema.optionalKey(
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
                    _id: '60197e8ff82d6c83b96c53ff',
                    active: false,
                    name: 'Rocket.Chat sample account',
                    email: 'info@rocket.chat',
                    description: '',
                    senderInfo: '',
                    department: 'GgYvrkAF63aeQmsh4',
                    smtp: {
                      server: 'smtp.gmail.com',
                      port: 465,
                      username: 'info@rocket.chat',
                      password: 'kkviepoenakbccwf',
                      secure: true,
                    },
                    imap: {
                      server: 'imap.gmail.com',
                      port: 993,
                      username: 'info@rocket.chat',
                      password: 'kkviepoenakbccwf',
                      secure: true,
                    },
                    _createdAt: '2021-02-02T16:32:15.069Z',
                    _updatedAt: '2021-09-06T17:43:49.257Z',
                    _createdBy: { _id: 'JxemcN9PDCdfzJeZr', username: 'ren.be' },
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
                'Resource not found': { value: { success: false, error: 'Resource not found' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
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
    '/api/v1/email-inbox/:_id',
    describeRoute({
      tags: ['Email Inbox'],
      summary: 'Delete Email Inbox by ID',
      description:
        'Delete Omnichannel email inbox using ID.\n\nPermissions required: `manage-email-inbox`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0-rc.0         | Added       |',
      operationId: 'delete-api-v1-email-inbox-_id',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': { value: { _id: '61717dd1066bc500096cb36d', success: true } },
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
                'Email not found': { value: { success: false, error: 'Resource not found' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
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
  .get(
    '/api/v1/email-inbox.search',
    describeRoute({
      tags: ['Email Inbox'],
      summary: 'Search Email Inbox',
      description:
        'Searches Omnichannel email inbox by email address.\n\nPermissions required: `manage-email-inbox`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0-rc.0         | Added       |',
      operationId: 'get-api-v1-email-inbox.search',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    emailInbox: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        active: Schema.optionalKey(Schema.Boolean),
                        name: Schema.optionalKey(Schema.String),
                        email: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        senderInfo: Schema.optionalKey(Schema.String),
                        department: Schema.optionalKey(Schema.String),
                        smtp: Schema.optionalKey(
                          Schema.Struct({
                            server: Schema.optionalKey(Schema.String),
                            port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            username: Schema.optionalKey(Schema.String),
                            password: Schema.optionalKey(Schema.String),
                            secure: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                        imap: Schema.optionalKey(
                          Schema.Struct({
                            server: Schema.optionalKey(Schema.String),
                            port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            username: Schema.optionalKey(Schema.String),
                            password: Schema.optionalKey(Schema.String),
                            secure: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                        _createdAt: Schema.optionalKey(Schema.String),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        _createdBy: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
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
                    emailInbox: {
                      _id: '60197e8ff82d6c83b96c53ff',
                      active: false,
                      name: 'Rocket.Chat sample account',
                      email: 'info@rocket.chat',
                      description: '',
                      senderInfo: '',
                      department: 'GgYvrkAF63aeQmsh4',
                      smtp: {
                        server: 'smtp.gmail.com',
                        port: 465,
                        username: 'info@rocket.chat',
                        password: 'kkviepoenakbccwf',
                        secure: true,
                      },
                      imap: {
                        server: 'imap.gmail.com',
                        port: 993,
                        username: 'info@rocket.chat',
                        password: 'kkviepoenakbccwf',
                        secure: true,
                      },
                      _createdAt: '2021-02-02T16:32:15.069Z',
                      _updatedAt: '2021-09-06T17:43:49.257Z',
                      _createdBy: { _id: 'JxemcN9PDCdfzJeZr', username: 'renato.becker' },
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/email-inbox.send-test/:_id',
    describeRoute({
      tags: ['Email Inbox'],
      summary: 'Send Test Email',
      description:
        "Send a test email from an Omnichannel email inbox to check its configuration. The workspace sends the email through the inbox's SMTP server to the verified email address of the authenticated user.\n\nThe authenticated user must have a verified email address.\n\nA successful response means the workspace queued the email. It doesn't confirm that the email was delivered.\n\nPermission required: `manage-email-inbox`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0         | Added       |",
      operationId: 'post-api-v1-email-inbox.send-test-id',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': { value: { _id: '60197e8ff82d6c83b96c53ff', success: true } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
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
  .get(
    '/api/v1/shield.svg',
    describeRoute({
      summary: 'Shield SVG',
      description:
        'A simple method, requires no authentication, that returns the shield svg(badge) to add in your website. It must have `API_Enable_Shields` enabled.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.55.0        | Added       |',
      operationId: 'get-api-v1-shield.svg',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
              examples: {
                Example: {
                  value:
                    '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="141" height="20"> <linearGradient id="b" x2="0" y2="100%"> <stop offset="0" stop-color="#bbb" stop-opacity=".1"/> <stop offset="1" stop-opacity=".1"/> </linearGradient> <mask id="a"> <rect width="141" height="20" rx="3" fill="#fff"/> </mask> <g mask="url(#a)"> <path fill="#555" d="M0 0h67v20H0z"/> <path fill="#4c1" d="M67 0h74v20H67z"/> <path fill="url(#b)" d="M0 0h141v20H0z"/> </g> <image x="5" y="3" width="14" height="14" xlink:href="/assets/favicon.svg"/> <g fill="#fff" font-family="DejaVu Sans,Verdana,Geneva,sans-serif" font-size="11"> <text x="24" y="15" fill="#010101" fill-opacity=".3">Rocket</text> <text x="24" y="14">Rocket</text> <text x="74" y="15" fill="#010101" fill-opacity=".3">JOIN CHAT</text> <text x="74" y="14">JOIN CHAT</text> </g> </svg>',
                },
              },
            },
          },
          headers: {
            'Content-Type': {
              schema: { type: 'string', example: 'image/svg+xml;charset=utf-8' },
              description: 'image/svg+xml;charset=utf-8',
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          icon: Schema.optionalKey(Schema.String),
          channel: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/spotlight',
    describeRoute({
      summary: 'Spotlight',
      description:
        "Searches for users or rooms that are visible to the user. It will only return rooms that user didn't join yet.\n\nIf the  <a href=\"https://docs.rocket.chat/docs/accounts\" target=\"_blank\">`Allow Anonymous Read` setting</a> is enabled, anonymous callers can use this endpoint to resolve public channels through the navbar search.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.9.0       | Changed the rate limit to 100 requests every 100 seconds per client IP address. |\n|8.6.0       | Added `usernames`, `type`, and `rid` query parameters, and allowed anonymous read when `Allow Anonymous Read` is enabled. |\n|0.64.0       | Added support to '#' and '@' searches, for channels and users respectively.       |\n|0.61.0      | Added       |",
      operationId: 'get-api-v1-spotlight',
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
                          name: Schema.optionalKey(Schema.String),
                          username: Schema.optionalKey(Schema.String),
                          status: Schema.optionalKey(Schema.String),
                          avatarETag: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    rooms: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    users: [
                      {
                        _id: 'rocket.cat',
                        name: 'Rocket.Cat',
                        username: 'rocket.cat',
                        status: 'online',
                        avatarETag: '5BB9B5ny5DkKdrwkq',
                      },
                    ],
                    rooms: [],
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          usernames: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          rid: Schema.optionalKey(Schema.String),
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
    '/api/v1/smtp.check',
    describeRoute({
      summary: 'Check SMTP',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    isSMTPConfigured: Schema.optionalKey(Schema.Boolean),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: { 'Example 1': { value: { isSMTPConfigured: true, success: true } } },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-smtp.check',
      description:
        'Use this endpoint to verify whether or not SMTP has been configured in the workspace.',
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
    '/api/v1/fingerprint',
    describeRoute({
      summary: 'Update Fingerprint',
      description:
        'Confirms how the workspace deployment should be handled after Rocket.Chat detects a change to its deployment fingerprint.\n\nOn startup, Rocket.Chat generates a deployment fingerprint based on the configured Site_Url and MongoDB connection string. If the generated fingerprint differs from the stored value, Rocket.Chat assumes the workspace may have been duplicated, migrated, or reconfigured.\n\nUse this endpoint to confirm how the deployment should be treated:\n\n- `new-workspace`: Treats the deployment as a new workspace. This clears the existing Rocket.Chat Cloud registration data and related credentials so the workspace can register again as a new instance. Use this option for cloned environments, staging instances created from production backups, or other duplicated deployments.\n\n- `updated-configuration`: Confirms that the deployment is the same workspace and that only its configuration has changed. This preserves the existing Rocket.Chat Cloud registration and is intended for legitimate migrations, infrastructure changes, or Site_Url updates.\n\nAfter processing either option, Rocket.Chat marks the deployment fingerprint as verified and dismisses the fingerprint verification prompt.\n\nPermission required: `manage-cloud`\n  \n### Changelog\n| Version | Description | \n| ------- | ----------- | \n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n| 8.6.0 | Added an authorization check. Callers without the `manage-cloud` permission now receive a `403` error instead of a successful response. |',
      operationId: 'post-api-v1-fingerprint',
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
                'Invalid Parameter': {
                  value: {
                    success: false,
                    error: 'Invalid body params',
                    errorType: 'error-invalid-body-params',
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
                'Permission Error': {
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
          setDeploymentAs: Schema.String.annotate({
            description:
              'Specifies how Rocket.Chat should handle a detected deployment fingerprint change. Use `new-workspace` to reset the current workspace registration and register the deployment as a new workspace, or `updated-configuration` to preserve the existing workspace registration and confirm that only the deployment configuration has changed. Either `new-workspace` or `updated-configuration`.',
            jsonSchemaExamples: ['new-workspace'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/licenses.info',
    describeRoute({
      tags: ['Licenses'],
      summary: 'Get Licenses',
      description:
        'Retrieves a list of all registered licenses and the details in the workspace.\n\nPermission required: `view-privileged-setting`.\n\nThe `licenses.isEnterprise` and `licenses.get` endpoints have been removed from 7.0. Use this endpoint instead.',
      operationId: 'get-api-v1-licenses.info',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    license: Schema.optionalKey(
                      Schema.Struct({
                        license: Schema.optionalKey(
                          Schema.Struct({
                            version: Schema.optionalKey(Schema.String),
                            information: Schema.optionalKey(
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.String),
                                autoRenew: Schema.optionalKey(Schema.Boolean),
                                createdAt: Schema.optionalKey(Schema.String),
                                visualExpiration: Schema.optionalKey(Schema.String),
                                notifyAdminsAt: Schema.optionalKey(Schema.String),
                                notifyUsersAt: Schema.optionalKey(Schema.String),
                                trial: Schema.optionalKey(Schema.Boolean),
                                cancellable: Schema.optionalKey(Schema.Boolean),
                                offline: Schema.optionalKey(Schema.Boolean),
                                grantedBy: Schema.optionalKey(Schema.Struct({})),
                                grantedTo: Schema.optionalKey(Schema.Struct({})),
                                tags: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      name: Schema.optionalKey(Schema.String),
                                      color: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                            validation: Schema.optionalKey(
                              Schema.Struct({
                                serverUrls: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      value: Schema.optionalKey(Schema.String),
                                      type: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                ),
                                cloudWorkspaceId: Schema.optionalKey(Schema.String),
                                serverUniqueId: Schema.optionalKey(Schema.String),
                                validPeriods: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      validUntil: Schema.optionalKey(Schema.String),
                                      invalidBehavior: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                ),
                                legalTextAgreement: Schema.optionalKey(
                                  Schema.Struct({
                                    type: Schema.optionalKey(Schema.String),
                                    acceptedVia: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                                statisticsReport: Schema.optionalKey(
                                  Schema.Struct({
                                    required: Schema.optionalKey(Schema.Boolean),
                                    allowedStaleInDays: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()),
                                    ),
                                  }),
                                ),
                              }),
                            ),
                            grantedModules: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({ module: Schema.optionalKey(Schema.String) }),
                              ),
                            ),
                            limits: Schema.optionalKey(
                              Schema.Struct({
                                guestUsers: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                      behavior: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                ),
                                roomsPerGuest: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                      behavior: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                ),
                                monthlyActiveContacts: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                      behavior: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                            cloudMeta: Schema.optionalKey(Schema.Struct({})),
                          }),
                        ),
                        activeModules: Schema.optionalKey(Schema.Array(Schema.String)),
                        preventedActions: Schema.optionalKey(
                          Schema.Struct({
                            activeUsers: Schema.optionalKey(Schema.Boolean),
                            guestUsers: Schema.optionalKey(Schema.Boolean),
                            roomsPerGuest: Schema.optionalKey(Schema.Boolean),
                            privateApps: Schema.optionalKey(Schema.Boolean),
                            marketplaceApps: Schema.optionalKey(Schema.Boolean),
                            monthlyActiveContacts: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                        limits: Schema.optionalKey(
                          Schema.Struct({
                            activeUsers: Schema.optionalKey(
                              Schema.Struct({
                                max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                            guestUsers: Schema.optionalKey(
                              Schema.Struct({
                                max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                            privateApps: Schema.optionalKey(
                              Schema.Struct({
                                max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                            marketplaceApps: Schema.optionalKey(
                              Schema.Struct({
                                max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                            monthlyActiveContacts: Schema.optionalKey(
                              Schema.Struct({
                                max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                          }),
                        ),
                        tags: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(Schema.String),
                              color: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        trial: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    license: {
                      license: {
                        version: '3.0',
                        information: {
                          id: '6569155ab286e50001b78ec1',
                          autoRenew: true,
                          createdAt: '2024-03-17T00:51:43.529361607Z',
                          visualExpiration: '2024-03-10T00:00:00Z',
                          notifyAdminsAt: '2024-03-10T00:00:00Z',
                          notifyUsersAt: '2024-03-10T00:00:00Z',
                          trial: true,
                          cancellable: true,
                          offline: false,
                          grantedBy: {},
                          grantedTo: {},
                          tags: [{ name: 'Enterprise trial', color: '#F3BE08' }],
                        },
                        validation: {
                          serverUrls: [{ value: 'testspace.rocket.chat', type: 'url' }],
                          cloudWorkspaceId: '64df890111e1f20001d201b4',
                          serverUniqueId: 'tgxSuzXmWe68S3kWR',
                          validPeriods: [
                            {
                              validUntil: '2024-03-24T00:00:00Z',
                              invalidBehavior: 'invalidate_license',
                            },
                          ],
                          legalTextAgreement: { type: 'required', acceptedVia: 'cloud' },
                          statisticsReport: { required: true, allowedStaleInDays: 2 },
                        },
                        grantedModules: [
                          { module: 'auditing' },
                          { module: 'canned-responses' },
                          { module: 'ldap-enterprise' },
                          { module: 'livechat-enterprise' },
                          { module: 'voip-enterprise' },
                          { module: 'omnichannel-mobile-enterprise' },
                          { module: 'engagement-dashboard' },
                          { module: 'push-privacy' },
                          { module: 'scalability' },
                          { module: 'teams-mention' },
                          { module: 'saml-enterprise' },
                          { module: 'oauth-enterprise' },
                          { module: 'device-management' },
                          { module: 'federation' },
                          { module: 'videoconference-enterprise' },
                          { module: 'message-read-receipt' },
                          { module: 'outlook-calendar' },
                          { module: 'hide-watermark' },
                          { module: 'custom-roles' },
                          { module: 'accessibility-certification' },
                        ],
                        limits: {
                          guestUsers: [
                            { max: 235, behavior: 'start_fair_policy' },
                            { max: 235, behavior: 'prevent_action' },
                          ],
                          roomsPerGuest: [
                            { max: 1, behavior: 'start_fair_policy' },
                            { max: 1, behavior: 'prevent_action' },
                          ],
                          monthlyActiveContacts: [
                            { max: -1, behavior: 'start_fair_policy' },
                            { max: -1, behavior: 'prevent_action' },
                          ],
                        },
                        cloudMeta: {},
                      },
                      activeModules: [
                        'auditing',
                        'canned-responses',
                        'ldap-enterprise',
                        'livechat-enterprise',
                        'voip-enterprise',
                        'omnichannel-mobile-enterprise',
                        'engagement-dashboard',
                        'push-privacy',
                        'scalability',
                        'teams-mention',
                        'saml-enterprise',
                        'oauth-enterprise',
                        'device-management',
                        'federation',
                        'videoconference-enterprise',
                        'message-read-receipt',
                        'outlook-calendar',
                        'hide-watermark',
                        'custom-roles',
                        'accessibility-certification',
                      ],
                      preventedActions: {
                        activeUsers: false,
                        guestUsers: false,
                        roomsPerGuest: false,
                        privateApps: false,
                        marketplaceApps: false,
                        monthlyActiveContacts: false,
                      },
                      limits: {
                        activeUsers: { max: -1 },
                        guestUsers: { max: 235 },
                        privateApps: { max: -1 },
                        marketplaceApps: { max: -1 },
                        monthlyActiveContacts: { max: -1 },
                      },
                      tags: [{ name: 'Enterprise trial', color: '#F3BE08' }],
                      trial: true,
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
    '/api/v1/licenses.add',
    describeRoute({
      tags: ['Licenses'],
      summary: 'Add License',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nYou may want to <a href="https://docs.rocket.chat/docs/rocketchat-air-gapped-deployment" target="_blank">deploy your workspace in an air-gapped environment</a>. Since the server has no internet to communicate with the cloud, we provide a license for your subscribed plan that you can apply manually to upgrade your workspace.\n\nPermission required: `edit-privileged-setting`.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.10.0         | Added       |\n\nA successful response only means the license provided follows the accepted format. Check your <a href="https://docs.rocket.chat/docs/subscription" target="_blank">workspace subscription</a> to confirm if the license is valid and was applied to your workspace. Alternatively, you can check <b><a href="https://developer.rocket.chat/apidocs/get-licenses-1" target="_blank">Get Licenses</a></b> endpoint.',
      operationId: 'post-api-v1-licenses.add',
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
                'Missing Parameter': {
                  value: {
                    success: false,
                    errorType: 'error-invalid-params',
                    error: "must have required property 'license'",
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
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
      Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/licenses.validate',
    describeRoute({
      tags: ['Licenses'],
      summary: 'Validate License',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nValidates a Rocket.Chat license against the current workspace without applying it. Use this endpoint to preview a license before applying it with the <b><a href="https://developer.rocket.chat/apidocs/add-license" target="_blank">Add License</a></b> endpoint. It accepts both V2 and V3 (JWT) license formats.\n\nA valid license returns a success response. An invalid license returns a failure response with the validation behaviors that rejected it listed in the `reasons` array.\n\nPermission required: `edit-privileged-setting`.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.7.0         | Added       |',
      operationId: 'post-api-v1-licenses.validate',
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
                    reasons: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          behavior: Schema.optionalKey(Schema.String),
                          reason: Schema.optionalKey(Schema.String),
                          modules: Schema.optionalKey(Schema.Array(Schema.String)),
                          limit: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
              examples: {
                'Invalid License': {
                  value: {
                    success: false,
                    error: 'license-invalid',
                    reasons: [{ behavior: 'invalidate_license', reason: 'url' }],
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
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
          license: Schema.String.annotate({
            description: 'The encrypted license string to validate.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/licenses.maxActiveUsers',
    describeRoute({
      tags: ['Licenses'],
      summary: 'Get Maximum Active User',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieves a list of the maximum active users.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|4.0.0         | Added       |',
      operationId: 'get-licenses.maxActiveUsers',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    maxActiveUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    activeUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': { value: { maxActiveUsers: 25, activeUsers: 0, success: true } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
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
    '/api/v1/commands.get',
    describeRoute({
      tags: ['Commands'],
      summary: 'Get Slash Command',
      description:
        'Get details of a specific slash command.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.60.2       | Added       |',
      operationId: 'get-api-v1-commands.get',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    command: Schema.optionalKey(
                      Schema.Struct({
                        command: Schema.optionalKey(Schema.String),
                        params: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        clientOnly: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    command: {
                      command: 'me',
                      params: 'your_message',
                      description: 'Displays_action_text',
                      clientOnly: false,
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
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: { success: false, error: 'The query param "command" must be provided.' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ command: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/commands.list',
    describeRoute({
      tags: ['Commands'],
      summary: 'List Slash Commands',
      description:
        'Lists all available slash commands.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|0.60.2      | Added       |',
      operationId: 'get-api-v1-commands.list',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    commands: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          command: Schema.optionalKey(Schema.String),
                          clientOnly: Schema.optionalKey(Schema.Boolean),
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
                Success: {
                  value: {
                    commands: [
                      { command: 'invite-all-from', clientOnly: false },
                      { command: 'slackbridge-import', clientOnly: false },
                      {
                        command: 'gimme',
                        params: 'your_message_optional',
                        description: 'Slash_Gimme_Description',
                        clientOnly: false,
                      },
                      {
                        command: 'lennyface',
                        params: 'your_message_optional',
                        description: 'Slash_LennyFace_Description',
                        clientOnly: false,
                      },
                      {
                        command: 'shrug',
                        params: 'your_message_optional',
                        description: 'Slash_Shrug_Description',
                        clientOnly: false,
                      },
                      {
                        command: 'tableflip',
                        params: 'your_message_optional',
                        description: 'Slash_Tableflip_Description',
                        clientOnly: false,
                      },
                      {
                        command: 'unflip',
                        params: 'your_message_optional',
                        description: 'Slash_TableUnflip_Description',
                        clientOnly: false,
                      },
                      { command: 'create', clientOnly: false },
                      { command: 'help', clientOnly: false },
                      { command: 'invite', clientOnly: false },
                      { command: 'invite-all-to', clientOnly: false },
                      { command: 'archive', clientOnly: false },
                      { command: 'join', clientOnly: false },
                      { command: 'kick', clientOnly: false },
                      { command: 'leave', clientOnly: false },
                      { command: 'part', clientOnly: false },
                      {
                        command: 'me',
                        params: 'your_message',
                        description: 'Displays_action_text',
                        clientOnly: false,
                      },
                      { command: 'msg', clientOnly: false },
                      { command: 'mute', clientOnly: false },
                      { command: 'unmute', clientOnly: false },
                      {
                        command: 'topic',
                        params: 'Slash_Topic_Params',
                        description: 'Slash_Topic_Description',
                        clientOnly: false,
                      },
                      { command: 'unarchive', clientOnly: false },
                    ],
                    offset: 0,
                    count: 22,
                    total: 22,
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
          sort: Schema.optionalKey(Schema.String),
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
    '/api/v1/commands.preview',
    describeRoute({
      tags: ['Commands'],
      summary: "Get Command's Preview Data",
      description:
        "Fetches the command's preview data or executes the preview item.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |",
      operationId: 'get-api-v1-commands.preview',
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
                'Example 1': {
                  value: {
                    success: false,
                    error: 'You must provide a command to get the previews from.',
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
                    error: 'You are not allowed to do this',
                    errorType: 'error-forbidden',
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
          command: Schema.String,
          roomId: Schema.String,
          params: Schema.optionalKey(Schema.String),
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
    '/api/v1/commands.preview',
    describeRoute({
      tags: ['Commands'],
      summary: "Execute command's preview item",
      description:
        '### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|3.0.0      | Added `tmid` and `triggerId` fields       |\n|0.65.0      | Added|',
      operationId: 'post-api-v1-commands.preview',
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
                'Example 1': {
                  value: {
                    success: false,
                    error: 'You must provide a command to run the preview item on.',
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
                    error: 'You are not allowed to do this',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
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
          command: Schema.String.annotate({
            description: 'The name of the command to be executed.',
          }),
          roomId: Schema.String.annotate({ description: 'The ID of the room.' }),
          tmid: Schema.String.annotate({ description: 'The ID of the thread to run the command.' }),
          params: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Parameters of the command if required. It is `undefined` by default.',
            }),
          ),
          triggerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The triggerId generated by the client that allows the command to interact with the UI',
            }),
          ),
          previewItem: Schema.Struct({
            id: Schema.String.annotate({ description: 'The ID of the selected preview item' }),
            type: Schema.String.annotate({ description: 'The type of the selected preview item' }),
            value: Schema.String.annotate({
              description: 'The value of the selected preview item',
            }),
          }).annotate({
            description: 'The data of the preview item to be executed by the command',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/commands.run',
    describeRoute({
      tags: ['Commands'],
      summary: 'Execute a Slash Command',
      description:
        'Execute a slash command in the specified room.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|3.0.0      | Added `triggerId` property       |\n|2.0.0      | Added `tmid` property      |\n|0.60.2      | Added        |',
      operationId: 'post-api-v1-commands.run',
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
                'Example 1': {
                  value: { success: false, error: 'You must provide a command to run.' },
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
                    error: 'You are not allowed to do this',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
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
          command: Schema.String.annotate({
            description: 'The name of the command to be executed.',
          }),
          roomId: Schema.String.annotate({ description: 'The ID of the room.' }),
          params: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Parameters of the command if required. It is `undefined` by default',
            }),
          ),
          tmid: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the thread to run the command.' }),
          ),
          triggerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The triggerId generated by the client that allows the command to interact with the UI',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/mailer',
    describeRoute({
      tags: ['Mailer'],
      summary: 'Send Mailer Endpoint',
      description:
        "Send emails to users from your workspace. Make sure that you have configured the <a href='https://docs.rocket.chat/docs/configure-email' target='_blank'>email settings</a> in the workspace.\n\n| Version      | Description |\n| ---------------- | ------------|\n|5.4.0      | Added      |",
      operationId: 'post-api-v1-mailer',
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
                    details: Schema.optionalKey(
                      Schema.Struct({ function: Schema.optionalKey(Schema.String) }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Invalid From Address': {
                  value: {
                    success: false,
                    error: 'Invalid from address [error-invalid-from-address]',
                    errorType: 'error-invalid-from-address',
                    details: { function: 'Mailer.sendMail' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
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
          from: Schema.String.annotate({
            description: 'A valid email address to send mails from.',
          }),
          subject: Schema.String.annotate({ description: 'The subject of the email.' }),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The body of the email. You must use `[unsubscribe]` for the unsubscription link. You may use `[name]`, `[fname]`, `[lname]` for the user's full name, first name or last name, respectively. You may use `[email]` for the user's email.",
            }),
          ),
          dryrun: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A boolean value. If true, will only send one email to the same address as in the `From` parameter.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/mailer.unsubscribe',
    describeRoute({
      tags: ['Mailer'],
      summary: 'Mailer Unsubscribe Endpoint',
      description:
        'Send emails to users from your workspace.\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|5.4.0         | Added      |',
      operationId: 'post-api-v1-mailer.unsubscribe',
      responses: { '200': TrueSuccessResponse, '401': AuthorizationErrorResponse },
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
            description: 'The user id of the user that created the mailer',
          }),
          createdAt: Schema.String.annotate({ description: 'The time the mailer was created' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/calendar-events.list',
    describeRoute({
      summary: 'Get List of Calendar Events',
      tags: ['Calendar Events'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    data: [
                      {
                        _id: '690b02874e7e8bcf6985b27a',
                        uid: 'C38WSSzrGd2NCjzqJ',
                        startTime: '2025-03-26T07:17:00.000Z',
                        endTime: '2025-03-26T07:18:00.000Z',
                        subject: 'Subject8',
                        description: 'Description8',
                        meetingUrl: null,
                        reminderMinutesBeforeStart: 10,
                        reminderTime: '2025-03-26T07:07:00.000Z',
                        notificationSent: false,
                        _updatedAt: '2025-11-05T07:53:43.420Z',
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
                    error: "must have required property 'date' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-calendar-events.list',
      description:
        "Use this endpoint to view the list of your calendar events for a specific date.\n\nWhen the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> integration runs in server-to-server mode, it imports your Outlook events with `source` set to `outlook`. The response includes these events only if the workspace license includes the `outlook-calendar` module.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | License-gated Outlook-synced events. Added `source` and `seriesMasterId`. |\n| 6.3.0   | Added |",
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ date: Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01'] }) }),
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
    '/api/v1/calendar-events.info',
    describeRoute({
      summary: 'Get Calendar Event Info',
      tags: ['Calendar Events'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    event: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        uid: Schema.optionalKey(Schema.String),
                        startTime: Schema.optionalKey(Schema.String),
                        endTime: Schema.optionalKey(Schema.String),
                        subject: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        meetingUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        reminderMinutesBeforeStart: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        reminderTime: Schema.optionalKey(Schema.String),
                        notificationSent: Schema.optionalKey(Schema.Boolean),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        source: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The integration that owns the event. Set to `outlook` for events imported by the Microsoft Exchange server-to-server sync. Not present on events created in Rocket.Chat or imported by the legacy desktop integration.',
                          }),
                        ),
                        seriesMasterId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The external ID of the recurring series that the event belongs to. Set on occurrences of recurring events imported by the Microsoft Exchange server-to-server sync.',
                          }),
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
                    event: {
                      _id: '690b02874e7e8bcf6985b27a',
                      uid: 'C38WSSzrGd2NCjzqJ',
                      startTime: '2025-03-26T07:17:00.000Z',
                      endTime: '2025-03-26T07:18:00.000Z',
                      subject: 'Subject8',
                      description: 'Description8',
                      meetingUrl: null,
                      reminderMinutesBeforeStart: 10,
                      reminderTime: '2025-03-26T07:07:00.000Z',
                      notificationSent: false,
                      _updatedAt: '2025-11-05T07:53:43.420Z',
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
                    error: "must have required property 'id' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Event not available': { value: { success: false } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-calendar-events.info',
      description:
        "Use this endpoint to get information about a specific calendar event.\n\nIf the event was imported by the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> server-to-server sync (`source` is `outlook`) and the workspace license does not include the `outlook-calendar` module, the endpoint returns a `400` error.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `source` and `seriesMasterId`. License-gated Outlook-synced events. |\n| 6.3.0   | Added |",
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['6909b8ea4e7e8bcf6985b1a8'] }),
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
    '/api/v1/calendar-events.create',
    describeRoute({
      summary: 'Create Calendar Event',
      tags: ['Calendar Events'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': { value: { id: '690b08674e7e8bcf6985b2d5', success: true } },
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
                'Managed by server sync': {
                  value: { success: false, error: 'error-calendar-managed-by-server-sync' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-calendar-events.create',
      description:
        "Create a new calendar event.\n\nWhen the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> integration mode is set to server-to-server, the workspace syncs Outlook events on the server. In that mode, requests that include `externalId` fail with `error-calendar-managed-by-server-sync`. Requests without `externalId` still create a Rocket.Chat event.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `error-calendar-managed-by-server-sync`. |\n| 7.6.0   | Added `busy` parameter. |\n| 6.3.0   | Added |",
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
          startTime: Schema.String.annotate({
            description: 'Enter the time at which the event starts.',
            jsonSchemaExamples: ['2025-11-05T07:17:00.000Z'],
          }),
          endTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Enter the time at which the event ends.',
              jsonSchemaExamples: ['2025-11-05T07:18:00.000Z'],
            }),
          ),
          subject: Schema.String.annotate({ description: 'Enter a subject for the event.' }),
          description: Schema.String.annotate({
            description: 'Enter a description for the event.',
          }),
          reminderMinutesBeforeStart: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Enter the number of minutes before the event that the reminder should be sent.',
              jsonSchemaExamples: [10],
            }),
          ),
          busy: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enter whether or not you want to set your status as busy.',
            }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If you want to use an external event from another calendar, enter the event ID (eid) of the external calendar event.',
              jsonSchemaExamples: [
                'NWwwcnU3NmM1NW03dDRtZGdkMWNjNDRmamsgcmFjaGFuYS52aXNhdmFkaXlhQHJvY2tldC5jaGF0',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.update',
    describeRoute({
      summary: 'Update Calendar Event',
      tags: ['Calendar Events'],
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
                    error: "must have required property 'eventId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Owned by Outlook sync': {
                  value: { success: false, error: 'error-calendar-event-owned-by-outlook-sync' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-calendar-events.update',
      description:
        "Update an existing calendar event.\n\nYou can't update events imported by the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> server-to-server sync (`source` is `outlook`). The request fails with `error-calendar-event-owned-by-outlook-sync`. Change these events in Outlook instead.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `error-calendar-event-owned-by-outlook-sync`. |\n| 7.6.0   | Added `busy` parameter. |\n| 6.3.0   | Added |",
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
          eventId: Schema.String.annotate({
            description: 'Enter the event ID that you want to update.',
          }),
          startTime: Schema.String.annotate({
            description: 'Enter the time at which the event starts.',
          }),
          endTime: Schema.optionalKey(
            Schema.String.annotate({ description: 'Enter the time at which the event ends.' }),
          ),
          subject: Schema.String.annotate({ description: 'Enter a subject for the event.' }),
          description: Schema.String.annotate({
            description: 'Enter a description for the event.',
          }),
          reminderMinutesBeforeStart: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Enter the number of minutes before the event that the reminder should be sent.',
            }),
          ),
          busy: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enter whether or not you want to set your status as busy.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.delete',
    describeRoute({
      summary: 'Delete Calendar Event',
      tags: ['Calendar Events'],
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
                'Example 1': { value: { success: false, error: 'invalid-calendar-event' } },
                'Owned by Outlook sync': {
                  value: { success: false, error: 'error-calendar-event-owned-by-outlook-sync' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-calendar-events.delete',
      description:
        "Delete a specific calendar event.\n\nYou can't delete events imported by the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> server-to-server sync (`source` is `outlook`). The request fails with `error-calendar-event-owned-by-outlook-sync`. Delete these events in Outlook instead.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `error-calendar-event-owned-by-outlook-sync`. |\n| 6.3.0   | Added |",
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
          eventId: Schema.String.annotate({
            description: 'Enter the event ID that you want to delete.',
            jsonSchemaExamples: ['6909b8ea4e7e8bcf6985b1a8'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/calendar-events.import',
    describeRoute({
      summary: 'Import Calendar Event',
      tags: ['Calendar Events'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': { value: { id: '690c2b2d4e7e8bcf6985b3d8', success: true } },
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
                    error: "must have required property 'externalId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Managed by server sync': {
                  value: { success: false, error: 'error-calendar-managed-by-server-sync' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-calendar-events.import',
      description:
        "Use this endpoint to import an exteral calendar event.\n\nWhen the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> integration mode is set to server-to-server, the workspace syncs Outlook events on the server and this endpoint fails with `error-calendar-managed-by-server-sync`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `error-calendar-managed-by-server-sync`. |\n| 7.6.0   | Added `busy` parameter. |\n| 6.3.0   | Added |",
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
          externalId: Schema.String.annotate({
            description: 'Enter the event ID (eid) of the external calendar event.',
          }),
          startTime: Schema.String.annotate({
            description: 'Enter the time at which the event begins.',
          }),
          endTime: Schema.optionalKey(
            Schema.String.annotate({ description: 'Enter the time at which the event ends.' }),
          ),
          subject: Schema.String.annotate({ description: 'Enter the event subject.' }),
          description: Schema.String.annotate({ description: 'Enter the event description.' }),
          reminderMinutesBeforeStart: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Enter the number of minutes before the event that the reminder must be sent.',
            }),
          ),
          busy: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enter whether or not you want to set your status as busy.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exchange.testConnection',
    describeRoute({
      summary: 'Test Exchange Connection',
      tags: ['Exchange'],
      operationId: 'post-api-v1-exchange.testConnection',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nTest whether Rocket.Chat can connect to Microsoft Exchange with the workspace <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server settings.\n\nRequires the `outlook-calendar` license module and the `test-admin-options` permission. Server-to-server sync must be enabled (`Outlook_Calendar_Enabled` on and Integration mode set to server-to-server).\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    provider: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The configured Exchange sync provider. Either `ews` or `graph`.',
                      }),
                    ),
                    message: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    provider: 'ews',
                    message: 'Exchange_Test_Connection_successful',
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
                'Server Sync Disabled': {
                  value: { success: false, error: 'Exchange_Server_Sync_Disabled' },
                },
                'Not Configured': {
                  value: { success: false, error: 'Exchange_Test_Connection_not_configured' },
                },
                'Authentication Failed': {
                  value: {
                    success: false,
                    error: 'Exchange_Test_Connection_authentication_failed',
                  },
                },
                'Authorization Failed': {
                  value: { success: false, error: 'Exchange_Test_Connection_authorization_failed' },
                },
                'Mailbox Not Found': {
                  value: { success: false, error: 'Exchange_Test_Connection_mailbox_not_found' },
                },
                'Connection Failed': {
                  value: { success: false, error: 'Exchange_Test_Connection_connection_failed' },
                },
                'Host Not Allowed': {
                  value: { success: false, error: 'Exchange_Test_Connection_host_not_allowed' },
                },
                'NTLM Unavailable': {
                  value: { success: false, error: 'Exchange_Test_Connection_ntlm_unavailable' },
                },
                'Endpoint Not Recognized': {
                  value: {
                    success: false,
                    error: 'Exchange_Test_Connection_endpoint_not_recognized',
                  },
                },
                'Rate Limited': {
                  value: { success: false, error: 'Exchange_Test_Connection_rate_limited' },
                },
                'License Required': {
                  value: {
                    success: false,
                    error: 'This is an enterprise feature [error-action-not-allowed]',
                    errorType: 'error-action-not-allowed',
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
              examples: {
                'Permission Error': {
                  value: {
                    success: false,
                    error:
                      'User does not have the permissions required for this action [error-unauthorized]',
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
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
                'Unexpected Response': {
                  value: { success: false, error: 'Exchange_Test_Connection_unexpected_response' },
                },
                'Sync State Invalid': {
                  value: { success: false, error: 'Exchange_Test_Connection_sync_state_invalid' },
                },
              },
            },
          },
        },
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
    '/api/v1/exchange.syncMyCalendar',
    describeRoute({
      summary: 'Sync My Exchange Calendar',
      tags: ['Exchange'],
      operationId: 'post-api-v1-exchange.syncMyCalendar',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nSync the authenticated user\'s Outlook calendar into Rocket.Chat through the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server integration.\n\nRequires the `outlook-calendar` license module. Server-to-server sync must be enabled. Rate limited to 5 requests per minute per user.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    upserted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    modified: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    deleted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': { value: { upserted: 2, modified: 1, deleted: 0, success: true } },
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
                'Server Sync Disabled': {
                  value: { success: false, error: 'Exchange_Server_Sync_Disabled' },
                },
                'Email Not Verified': {
                  value: { success: false, error: 'Exchange_Sync_email_not_verified' },
                },
                'Mailbox Not Found': {
                  value: { success: false, error: 'Exchange_Test_Connection_mailbox_not_found' },
                },
                'Rate Limited': {
                  value: { success: false, error: 'Exchange_Test_Connection_rate_limited' },
                },
                'Sync In Progress': {
                  value: { success: false, error: 'Exchange_Sync_in_progress' },
                },
                'License Required': {
                  value: {
                    success: false,
                    error: 'This is an enterprise feature [error-action-not-allowed]',
                    errorType: 'error-action-not-allowed',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
        '500': {
          description: 'Internal Server Error',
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
                'Sync Failed': { value: { success: false, error: 'Outlook_Sync_Failed' } },
              },
            },
          },
        },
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
    '/api/v1/exchange.syncMyContacts',
    describeRoute({
      summary: 'Sync My Exchange Contacts',
      tags: ['Exchange'],
      operationId: 'post-api-v1-exchange.syncMyContacts',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nSync the authenticated user\'s Outlook contacts into Rocket.Chat through the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server integration.\n\nRequires the `outlook-calendar` license module. Server-to-server sync and contact sync must both be enabled (`Exchange_Contacts_Sync_Enabled`). Rate limited to 3 requests per minute per user.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    folders: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    upserted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    modified: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    deleted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    pruned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    folders: 1,
                    upserted: 12,
                    modified: 3,
                    deleted: 1,
                    pruned: 0,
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
                'Server Sync Disabled': {
                  value: { success: false, error: 'Exchange_Server_Sync_Disabled' },
                },
                'Contacts Sync Disabled': {
                  value: { success: false, error: 'Exchange_Contacts_Sync_Disabled' },
                },
                'Email Not Verified': {
                  value: { success: false, error: 'Exchange_Sync_email_not_verified' },
                },
                'Sync In Progress': {
                  value: { success: false, error: 'Exchange_Sync_in_progress' },
                },
                'License Required': {
                  value: {
                    success: false,
                    error: 'This is an enterprise feature [error-action-not-allowed]',
                    errorType: 'error-action-not-allowed',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
        '500': {
          description: 'Internal Server Error',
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
                'Sync Failed': { value: { success: false, error: 'Outlook_contact_sync_failed' } },
              },
            },
          },
        },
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
    '/api/v1/contacts.list',
    describeRoute({
      summary: 'List Contacts',
      tags: ['Contacts'],
      operationId: 'get-api-v1-contacts.list',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nList the authenticated user\'s personal contacts. Returns local contacts created in Rocket.Chat. When the workspace license includes the `outlook-calendar` module, the response also includes contacts imported by the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server sync and reports their count in `syncedTotal`.\n\nWithout the `outlook-calendar` module, Outlook-synced contacts are omitted and `syncedTotal` is `0`.\n\nSortable fields: `displayName`, `emails.address`, `phones.raw`, `categories`, `companyName`, `officeLocation`, `favorite`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    items: Schema.optionalKey(Schema.Array(ContactSchema)),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    syncedTotal: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Number of Outlook-synced contacts owned by the caller. `0` without the `outlook-calendar` license.',
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    items: [
                      {
                        _id: '690c2b2d4e7e8bcf6985b3d8',
                        source: 'local',
                        displayName: 'John Doe',
                        givenName: 'John',
                        surname: 'Doe',
                        emails: [{ address: 'john.doe@example.com', label: 'work' }],
                        phones: [{ raw: '+1 555 0100', e164: '+15550100', label: 'mobile' }],
                        favorite: true,
                        _updatedAt: '2025-11-05T07:53:43.420Z',
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    syncedTotal: 0,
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
                'Invalid Sort Keys': {
                  value: { success: false, error: 'error-invalid-sort-keys' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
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
          favorite: Schema.optionalKey(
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
    '/api/v1/contacts.info',
    describeRoute({
      summary: 'Get Contact Info',
      tags: ['Contacts'],
      operationId: 'get-api-v1-contacts.info',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nGet one of the authenticated user\'s personal contacts by ID. Returns local contacts and, when the workspace license includes the `outlook-calendar` module, contacts imported by the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server sync.\n\nWithout the `outlook-calendar` module, Outlook-synced contacts return `404`. Sync-only fields (`uid`, `externalId`, `folderId`, `lastSyncAt`) are never included in the response.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contact: Schema.optionalKey(ContactSchema),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    contact: {
                      _id: '690c2b2d4e7e8bcf6985b3d8',
                      source: 'local',
                      displayName: 'John Doe',
                      givenName: 'John',
                      surname: 'Doe',
                      emails: [{ address: 'john.doe@example.com' }],
                      phones: [],
                      _updatedAt: '2025-11-05T07:53:43.420Z',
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
                  }),
                ),
              ),
              examples: {
                'Missing Contact ID': {
                  value: {
                    success: false,
                    error: "must have required property 'contactId' [error-invalid-params]",
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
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
              examples: { 'Not Found': { value: { success: false, error: 'Resource not found' } } },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactId: Schema.String.annotate({ jsonSchemaExamples: ['690c2b2d4e7e8bcf6985b3d8'] }),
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
    '/api/v1/contacts.create',
    describeRoute({
      summary: 'Create Contact',
      tags: ['Contacts'],
      operationId: 'post-api-v1-contacts.create',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nCreate a local personal contact for the authenticated user. The contact `source` is always `local`. `displayName` is built from `givenName` and optional `surname`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contact: Schema.optionalKey(ContactSchema),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    contact: {
                      _id: '690c2b2d4e7e8bcf6985b3d8',
                      source: 'local',
                      displayName: 'John Doe',
                      givenName: 'John',
                      surname: 'Doe',
                      companyName: 'Example Corp',
                      emails: [{ address: 'john.doe@example.com', label: 'work' }],
                      phones: [{ raw: '+1 555 0100', e164: '+15550100', label: 'mobile' }],
                      _updatedAt: '2025-11-05T07:53:43.420Z',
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
                  }),
                ),
              ),
              examples: {
                'Missing Given Name': {
                  value: {
                    success: false,
                    error: "must have required property 'givenName' [error-invalid-params]",
                  },
                },
                'Not Created': { value: { success: false, error: 'error-contact-not-created' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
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
        Schema.StructWithRest(
          Schema.Struct({
            givenName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                "Enter the contact's given name. Required and must contain a non-whitespace character.",
            }),
            surname: Schema.optionalKey(
              Schema.String.annotate({ description: "Enter the contact's surname." }),
            ),
            companyName: Schema.optionalKey(
              Schema.String.annotate({ description: "Enter the contact's company name." }),
            ),
            emails: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    address: Schema.String,
                    label: Schema.optionalKey(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['address', 'label'].includes(key)),
                  ),
                ),
              )
                .check(Schema.isMaxLength(10))
                .annotate({ description: 'Up to 10 email addresses.' }),
            ),
            phones: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({ raw: Schema.String, label: Schema.optionalKey(Schema.String) }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['raw', 'label'].includes(key)),
                  ),
                ),
              )
                .check(Schema.isMaxLength(10))
                .annotate({
                  description:
                    'Up to 10 phone numbers. When `raw` includes a resolvable country code, the response also includes `e164`.',
                }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['givenName', 'surname', 'companyName', 'emails', 'phones'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.update',
    describeRoute({
      summary: 'Update Contact',
      tags: ['Contacts'],
      operationId: 'post-api-v1-contacts.update',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nUpdate a local personal contact owned by the authenticated user. Contacts imported by the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server sync cannot be updated and return `404` with `error-contact-not-found`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contact: Schema.optionalKey(ContactSchema),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    contact: {
                      _id: '690c2b2d4e7e8bcf6985b3d8',
                      source: 'local',
                      displayName: 'John Renamed',
                      givenName: 'John',
                      surname: 'Renamed',
                      emails: [],
                      phones: [],
                      _updatedAt: '2025-11-05T08:10:00.000Z',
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
                  }),
                ),
              ),
              examples: {
                'Missing Contact ID': {
                  value: {
                    success: false,
                    error: "must have required property 'contactId' [error-invalid-params]",
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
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
              examples: {
                'Not Found': { value: { success: false, error: 'error-contact-not-found' } },
              },
            },
          },
        },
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
        Schema.StructWithRest(
          Schema.Struct({
            contactId: Schema.String.annotate({ description: 'Enter the contact ID to update.' }),
            givenName: Schema.String.annotate({ description: "Enter the contact's given name." }),
            surname: Schema.optionalKey(
              Schema.String.annotate({
                description: "Enter the contact's surname. Omit the field to clear it.",
              }),
            ),
            companyName: Schema.optionalKey(
              Schema.String.annotate({ description: "Enter the contact's company name." }),
            ),
            emails: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    address: Schema.String,
                    label: Schema.optionalKey(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['address', 'label'].includes(key)),
                  ),
                ),
              ).check(Schema.isMaxLength(10)),
            ),
            phones: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({ raw: Schema.String, label: Schema.optionalKey(Schema.String) }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['raw', 'label'].includes(key)),
                  ),
                ),
              ).check(Schema.isMaxLength(10)),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['contactId', 'givenName', 'surname', 'companyName', 'emails', 'phones'].includes(
                key,
              ),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.delete',
    describeRoute({
      summary: 'Delete Contact',
      tags: ['Contacts'],
      operationId: 'post-api-v1-contacts.delete',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nDelete a local personal contact owned by the authenticated user. Contacts imported by the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server sync cannot be deleted here and return `404` with `error-contact-not-found`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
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
                'Missing Contact ID': {
                  value: {
                    success: false,
                    error: "must have required property 'contactId' [error-invalid-params]",
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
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
              examples: {
                'Not Found': { value: { success: false, error: 'error-contact-not-found' } },
              },
            },
          },
        },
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
        Schema.StructWithRest(
          Schema.Struct({
            contactId: Schema.String.annotate({
              description: 'Enter the contact ID to delete.',
              jsonSchemaExamples: ['690c2b2d4e7e8bcf6985b3d8'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['contactId'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/contacts.favorite',
    describeRoute({
      summary: 'Favorite Contact',
      tags: ['Contacts'],
      operationId: 'post-api-v1-contacts.favorite',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nMark or unmark a personal contact as favorite. Works for local contacts and for Outlook contacts synced with the Microsoft Graph provider. Contacts synced with EWS keep their favorite state in Outlook, so this endpoint returns `404` with `error-contact-not-found` for those contacts.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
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
                'Missing Favorite': {
                  value: {
                    success: false,
                    error: "must have required property 'favorite' [error-invalid-params]",
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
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
              examples: {
                'Not Found': { value: { success: false, error: 'error-contact-not-found' } },
              },
            },
          },
        },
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
        Schema.StructWithRest(
          Schema.Struct({
            contactId: Schema.String.annotate({ description: 'Enter the contact ID.' }),
            favorite: Schema.Boolean.annotate({
              description:
                'Enter `true` to favorite the contact, or `false` to remove the favorite.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['contactId', 'favorite'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps/public/:app-id/incoming',
    describeRoute({
      summary: 'Close Chat or Perform Handover',
      tags: ['Rasa App'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ msg: Schema.optionalKey(Schema.String) }),
                ),
              ),
              examples: {
                'Close chat': { value: { msg: ' Close chat request handled successfully' } },
                'Perform handover': {
                  value: { msg: ' Perform Handover request handled successfully' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-apps-public-app-id-incoming',
      description:
        'Close a chat session or perform handover. The appropriate endpoint URL including the `appId` for  closing chat or perfoming handover in your workspace is displayed under **App Info > Details > APIs > POST incoming** section of the Rasa app.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.0.0     | Added       |',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'app-id': Schema.String }))),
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
          action: Schema.String.annotate({
            description: 'The action can either be `handover` or `close-chat`. ',
          }),
          sessionId: Schema.String.annotate({ description: 'The ID of the Rasa session.' }),
          actionData: Schema.optionalKey(
            Schema.Struct({
              targetDepartment: Schema.optionalKey(
                Schema.String.annotate({ description: 'The targeted department.' }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference/jitsi.update-timeout',
    describeRoute({
      summary: 'Update Jitsi Timeout',
      tags: ['Jitsi App'],
      description:
        '### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.74.0        | Added       |',
      operationId: 'post-api-v1-video-conference-jitsi.update-timeout',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    jitsiTimeout: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Success: { value: { jitsiTimeout: '2019-01-16T13:17:11.951Z', success: true } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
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
          roomId: Schema.String.annotate({
            description: 'The room Id of the room to update the jitsi timeout.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps/public/:appId/templateMessage',
    describeRoute({
      tags: ['WhatsApp'],
      summary: 'Send a WhatsApp Template Message',
      description:
        'Use this endpoint to send WhatsApp template messages directly to specified contacts from your workspace.\n\n1. Click the **Marketplace** icon from the main menu. Select **Explore** from the drop-down menu.\n2. Locate your preferred <a href="https://docs.rocket.chat/docs/whatsapp-apps" target="_blank">WhatsApp App</a>.\n3. Go to *App Info > Details > APIs* and find the `POST templateMessage` section.\n4. Copy the `POST templateMessage` endpoint URL for your WhatsApp app from the provided curl example. This URL includes the required `appId`. Send a template message request using this URL as the endpoint.\n\nBefore sending template messages from Rocket.Chat through any <a href="https://docs.rocket.chat/docs/whatsapp-apps" target="_blank">WhatsApp App</a>, ensure that you have set up the templates in respective WhatsApp provider account. Refer to the official guide for details on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#set-up-template-messages-on-whatsapp" target="_blank">configuring template messages for each WhatsApp app</a>.',
      operationId: 'post-api-apps-public-app_id-templateMessage',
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
                'Too many phone numbers': {
                  value: {
                    success: false,
                    error: 'Too many phone numbers! Please make sure that phoneNumbers are <= 250',
                  },
                },
                'Agent Not Found': {
                  value: { success: false, error: 'No Agent found with username abc98' },
                },
                'Department Not Found': {
                  value: {
                    success: false,
                    error: 'No Department found with id/Name SalesDepartment',
                  },
                },
                'Invalid WhatsApp Contact': {
                  value: {
                    success: false,
                    error:
                      'Connected WhatsApp Number (connectedWhatsAppNo) i.e. 565412001234 is not a valid WhatsApp contact. Contact Status is invalid',
                  },
                },
                'Invalid Connected WhatsApp Number': {
                  value: {
                    success: false,
                    error:
                      'Error! Connected WhatsApp Number (connectedWhatsAppNo) i.e. 565412001234 has not been registered yet on Rocket.Chat. Please goto #omnichannel-whatsapp-setup channel and connect this WhatsApp number first there before sending this request again.',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phoneNumbers: Schema.Array(Schema.String).annotate({
            description:
              'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
          }),
          connectedWhatsAppNo: Schema.String.annotate({
            description:
              'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
          }),
          targetAgent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
            }),
          ),
          targetDepartment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
            }),
          ),
          template: Schema.Struct({
            namespace: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            language: Schema.optionalKey(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                policy: Schema.optionalKey(Schema.String),
              }),
            ),
            components: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  parameters: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.String),
                        text: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          }).annotate({
            description:
              'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
