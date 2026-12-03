import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ApiKeySchema,
  ApiSecretSchema,
  ApplicationCreatedSchema,
  ApplicationsSchema,
} from '../components'

export const rootHandler = new Hono()
  .get(
    '/',
    describeRoute({
      description:
        'You use a `GET` request to retrieve details of all applications associated with your account.',
      operationId: 'retrieveApplications',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApplicationsSchema) } },
          description: 'OK',
        },
      },
      summary: 'Retrieve all Applications',
    }),
    validator(
      'query',
      type({
        api_key: 'string',
        api_secret: 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/',
    describeRoute({
      description: 'You use a `POST` request to create a new application.',
      operationId: 'createApplication',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ApplicationCreatedSchema) } },
          description: 'Created',
        },
      },
      summary: 'Create Application',
    }),
    validator(
      'json',
      type({
        'answer_method?': type('string').describe(
          'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
        ),
        'answer_url?': type('string').describe(
          'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`. Required for inbound calls only.',
        ),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        'event_method?': type('string').describe(
          'The HTTP method used to send event information to `event_url`. The default value is `POST`. For `voice` type applications only.',
        ),
        'event_url?': type('string').describe(
          'Nexmo sends event information asynchronously to this URL when status changes for `voice` applications. Always required for `voice` applications.',
        ),
        'inbound_method?': type('string').describe(
          'The HTTP method used to send event information to `inbound_url`. The default value is `POST`. For `messages` type applications only.',
        ),
        'inbound_url?': type('string').describe(
          'Nexmo sends a request to this URL when an inbound message is received. Required for `messages` type applications only.',
        ),
        name: type('string').describe('The name of your application.'),
        'status_method?': type('string').describe(
          'The HTTP method used to send event information to `status_url`. The default value is `POST`. For `messages` type applications only.',
        ),
        'status_url?': type('string').describe(
          'Nexmo sends event information asynchronously to this URL when status changes. Required for `messages` type applications only.',
        ),
        type: type("'voice' | 'messages'").describe(
          'The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
