import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  _4XXErrorSchemaSchema,
  _5XXErrorSchemaSchema,
  ChannelSubscriptionsSchema,
  ChannelSubscriptionsWithDerivedFieldSchema,
  CommunicationChannelsSchema,
  CommunicationPreferencesSchema,
  CommunicationTypesSchema,
  ConsumerCreateSchema,
  ConsumerCreateResponseSchema,
  _500ErrorResponseResponse,
} from '../components'

export const consumersHandler = new Hono()
  .get(
    '/consumers/:tenant',
    describeRoute({
      description:
        'Currently this operation only supports retrieving a count of consumer accounts given an email address.',
      responses: {
        '200': {
          content: {
            'text/plain': {
              example: 1,
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: 'Success',
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [
                  { description: 'The Email is missing or invalid.', errorCode: 'InvalidEmail' },
                ],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Tenant not found', errorCode: 'TenantNotFound' }],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'The specified tenant does not exist.',
        },
        '500': _500ErrorResponseResponse,
        '501': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'Non-Count queries have not been implemented',
                    errorCode: 'NotImplemented',
                  },
                ],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_5XXErrorSchemaSchema)),
            },
          },
          description: 'The operation has not been implemented',
        },
      },
      summary: 'Get consumers details',
      tags: ['Consumers', 'publicly-accessible'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emailAddress: Schema.String,
          accountType: Schema.Literal('registered').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('registered')),
          ),
          count: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:tenant',
    describeRoute({
      description: 'Creates a consumer for the given tenant.',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsumerCreateResponseSchema)),
            },
          },
          description: 'Consumer created.',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Email is required.', errorCode: 'BadRequest' }],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Bad request.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Not authorized to do this.', errorCode: 'Forbidden' }],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Forbidden.',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Tenant not found', errorCode: 'TenantNotFound' }],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'The specified tenant does not exist.',
        },
        '409': {
          content: {
            'application/json': {
              example: {
                errors: [
                  { description: 'The specified email already exists', errorCode: 'Conflict' },
                ],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'The specified email already exists.',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Create consumer',
      tags: ['Consumers', 'publicly-accessible'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ConsumerCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:tenant/me/communication-preferences',
    describeRoute({
      description: 'Get all communication preferences for a given consumer.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { marketing: { isDefault: false, subscribedChannels: ['email', 'sms'] } },
              schema: resolver(Schema.toStandardSchemaV1(CommunicationPreferencesSchema)),
            },
          },
          description: 'Success',
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'You are unauthorized to perform this request.',
                    errorCode: 'Unauthorized',
                  },
                ],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'You are forbidden from performing this request.',
                    errorCode: 'Forbidden',
                  },
                ],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Tenant could not be found.', errorCode: 'NotFound' }],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get communication preferences',
      tags: ['Consumers', 'publicly-accessible'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:tenant/me/communication-preferences/:type',
    describeRoute({
      description: "Get channel subscriptions for a given consumer's communication preference type",
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { isDefault: false, subscribedChannels: ['email', 'sms'] },
              schema: resolver(
                Schema.toStandardSchemaV1(ChannelSubscriptionsWithDerivedFieldSchema),
              ),
            },
          },
          description: 'Success',
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'You are unauthorized to perform this request.',
                    errorCode: 'Unauthorized',
                  },
                ],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'You are forbidden from performing this request.',
                    errorCode: 'Forbidden',
                  },
                ],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Tenant could not be found.', errorCode: 'NotFound' }],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: "Get channel subscriptions for a given consumer's communication preference type",
      tags: ['Consumers', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, type: CommunicationTypesSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/consumers/:tenant/me/communication-preferences/:type',
    describeRoute({
      description:
        "Set only the channel subscriptions for a given consumer's communication preference type. E.g., An empty list of subscribed Channels implies unsubscribe from all channels.",
      responses: {
        '204': { content: {}, description: 'Success' },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'You are unauthorized to perform this request.',
                    errorCode: 'Unauthorized',
                  },
                ],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Tenant could not be found.', errorCode: 'NotFound' }],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': _500ErrorResponseResponse,
      },
      summary:
        "Set only the channel subscriptions for a given consumer's communication preference type",
      tags: ['Consumers', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, type: CommunicationTypesSchema }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChannelSubscriptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:tenant/me/communication-preferences/:type/subscribedChannels/:channel',
    describeRoute({
      description: 'Subscribe to a specific communication preference channel.',
      responses: {
        '204': { content: {}, description: 'Success' },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'You are unauthorized to perform this request.',
                    errorCode: 'Unauthorized',
                  },
                ],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'You are forbidden from performing this request.',
                    errorCode: 'Forbidden',
                  },
                ],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Tenant could not be found.', errorCode: 'NotFound' }],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Subscribe to a specific communication preference channel',
      tags: ['Consumers', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          type: CommunicationTypesSchema,
          channel: CommunicationChannelsSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/consumers/:tenant/me/communication-preferences/:type/subscribedChannels/:channel',
    describeRoute({
      description: 'Remove subscription of a specific communication preference channel.',
      responses: {
        '204': { content: {}, description: 'Success' },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'You are unauthorized to perform this request.',
                    errorCode: 'Unauthorized',
                  },
                ],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Tenant could not be found.', errorCode: 'NotFound' }],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Remove subscription of a specific communication preference channel',
      tags: ['Consumers', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          type: CommunicationTypesSchema,
          channel: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
