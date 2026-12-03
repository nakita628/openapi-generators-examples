import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SenderIdRequestSchema, SenderIDSchema } from '../components'

export const sendersHandler = new Hono()
  .get(
    '/senders',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a list of all sender identities that have been created for your account.**',
      operationId: 'GET_v3-senders',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    result: [
                      {
                        address: '123 Elm St.',
                        address_2: 'Apt. 456',
                        city: 'Denver',
                        country: 'United States',
                        created_at: 1449872165,
                        from: { email: 'from@example.com', name: 'Example INC' },
                        id: 1,
                        locked: false,
                        nickname: 'My Sender ID',
                        reply_to: { email: 'replyto@example.com', name: 'Example INC' },
                        state: 'Colorado',
                        updated_at: 1449872165,
                        verified: true,
                        zip: '80202',
                      },
                    ],
                  },
                },
              },
              schema: resolver(type({ 'result?': type(SenderIDSchema).array() })),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get all Sender Identities',
      tags: ['Sender Identities API'],
    }),
    validator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders',
    describeRoute({
      description:
        '**This endpoint allows you to create a new sender identity.**\n\nYou may create up to 100 unique sender identities.',
      operationId: 'POST_senders',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    address: '123 Elm St.',
                    address_2: 'Apt. 456',
                    city: 'Denver',
                    country: 'United States',
                    created_at: 1449872165,
                    from: { email: 'from@example.com', name: 'Example INC' },
                    id: 1,
                    locked: false,
                    nickname: 'My Sender ID',
                    reply_to: { email: 'replyto@example.com', name: 'Example INC' },
                    state: 'Colorado',
                    updated_at: 1449872165,
                    verified: true,
                    zip: '80202',
                  },
                },
              },
              schema: resolver(SenderIDSchema),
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
                      { field: '', message: 'The JSON you have submitted cannot be parsed.' },
                      {
                        field: '',
                        message:
                          "You've reached your limit of 100 sender identities. Please delete one or more and try again.",
                      },
                      { field: 'nickname', message: 'nickname is required.' },
                      {
                        field: 'nickname',
                        message: 'You already have a sender identity with the same nickname.',
                      },
                      { field: 'from_name', message: 'from_name is required.' },
                      { field: 'from_email', message: 'from_email is required.' },
                      { field: 'from_email', message: 'From email is not a valid email address.' },
                      { field: 'reply_to', message: 'reply_to is required.' },
                      {
                        field: 'reply_to',
                        message: 'Reply to email is not a valid email address.',
                      },
                      { field: 'address', message: 'address is required.' },
                      { field: 'city', message: 'city is required.' },
                      { field: 'country', message: 'country is required.' },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  'errors?': type(type({ 'field?': 'string', 'message?': 'string' })).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create a Sender Identity',
      tags: ['Sender Identities API'],
    }),
    validator('header', type({ 'on-behalf-of?': 'string' })),
    validator(
      'json',
      type(SenderIdRequestSchema).and(
        type({
          'from?': type({ email: 'unknown' }),
          'reply_to?': type({ email: 'unknown' }),
          nickname: 'unknown',
          address: 'unknown',
          city: 'unknown',
          country: 'unknown',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/senders/:sender_id',
    describeRoute({
      description: '**This endpoint allows you to retrieve a specific sender identity.**',
      operationId: 'GET_v3-senders-sender_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    address: '123 Elm St.',
                    address_2: 'Apt. 456',
                    city: 'Denver',
                    country: 'United States',
                    created_at: 1449872165,
                    from: { email: 'from@example.com', name: 'Example INC' },
                    id: 1,
                    locked: false,
                    nickname: 'My Sender ID',
                    reply_to: { email: 'replyto@example.com', name: 'Example INC' },
                    state: 'Colorado',
                    updated_at: 1449872165,
                    verified: true,
                    zip: '80202',
                  },
                },
              },
              schema: resolver(SenderIDSchema),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: 'id', message: 'resource not found' }] } },
              },
              schema: resolver(
                type({
                  'errors?': type(type({ 'field?': 'string', 'message?': 'string' })).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'View a Sender Identity',
      tags: ['Sender Identities API'],
    }),
    validator(
      'param',
      type({
        sender_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/senders/:sender_id',
    describeRoute({
      description: '**This endoint allows you to delete one of your sender identities.**',
      operationId: 'DELETE_v3-senders-sender_id',
      responses: {
        '204': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
        '403': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      {
                        field: 'locked',
                        message: 'You may only delete a sender identity when it is unlocked.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  'errors?': type(type({ 'field?': 'string', 'message?': 'string' })).array(),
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
                response: { value: { errors: [{ field: 'id', message: 'resource not found' }] } },
              },
              schema: resolver(
                type({
                  'errors?': type(type({ 'field?': 'string', 'message?': 'string' })).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a Sender Identity',
      tags: ['Sender Identities API'],
    }),
    validator(
      'param',
      type({
        sender_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/senders/:sender_id',
    describeRoute({
      description:
        '**This endpoint allows you to update a sender identity.**\n\nUpdates to `from.email` require re-verification.\n\nPartial updates are allowed, but fields that are marked as "required" in the POST (create) endpoint must not be nil if that field is included in the PATCH request.',
      operationId: 'PATCH_v3-senders-sender_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    address: '123 Elm St.',
                    address_2: 'Apt. 456',
                    city: 'Denver',
                    country: 'United States',
                    created_at: 1449872165,
                    from: { email: 'from@example.com', name: 'Example INC' },
                    id: 1,
                    locked: false,
                    nickname: 'My Sender ID',
                    reply_to: { email: 'replyto@example.com', name: 'Example INC' },
                    state: 'Colorado',
                    updated_at: 1449872165,
                    verified: true,
                    zip: '80202',
                  },
                },
              },
              schema: resolver(SenderIDSchema),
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
                      { field: '', message: 'The JSON you have submitted cannot be parsed.' },
                      { field: 'nickname', message: 'nickname is required.' },
                      {
                        field: 'nickname',
                        message: 'You already have a sender identity with the same nickname.',
                      },
                      { field: 'from_name', message: 'from_name is required.' },
                      { field: 'from_email', message: 'from_email is required.' },
                      { field: 'from_email', message: 'From email is not a valid email address.' },
                      { field: 'reply_to', message: 'reply_to is required.' },
                      {
                        field: 'reply_to',
                        message: 'Reply to email is not a valid email address.',
                      },
                      { field: 'address', message: 'address is required.' },
                      { field: 'city', message: 'city is required.' },
                      { field: 'country', message: 'country is required.' },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  'errors?': type(type({ 'field?': 'string', 'message?': 'string' })).array(),
                }),
              ),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      {
                        field: 'locked',
                        message: 'You may only update a sender identity when it is unlocked.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  'errors?': type(type({ 'field?': 'string', 'message?': 'string' })).array(),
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
                response: { value: { errors: [{ field: 'id', message: 'resource not found' }] } },
              },
              schema: resolver(
                type({
                  'errors?': type(type({ 'field?': 'string', 'message?': 'string' })).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update a Sender Identity',
      tags: ['Sender Identities API'],
    }),
    validator(
      'param',
      type({
        sender_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'on-behalf-of?': 'string' })),
    validator('json', SenderIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders/:sender_id/resend_verification',
    describeRoute({
      description: '**This enpdoint allows you to resend a sender identity verification email.**',
      operationId: 'POST_v3-senders-sender_id-resend_verification',
      responses: {
        '204': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      {
                        field: '',
                        message: 'The Sender Identity is already verified.  No email sent.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  'errors?': type(type({ 'field?': 'string', 'message?': 'string' })).array(),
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
                response: { value: { errors: [{ field: 'id', message: 'resource not found' }] } },
              },
              schema: resolver(
                type({
                  'errors?': type(type({ 'field?': 'string', 'message?': 'string' })).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Resend Sender Identity Verification',
      tags: ['Sender Identities API'],
    }),
    validator(
      'param',
      type({
        sender_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
