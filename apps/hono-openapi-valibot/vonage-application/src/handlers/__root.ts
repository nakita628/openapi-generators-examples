import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        api_key: v.string(),
        api_secret: v.string(),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        page_index: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
      v.object({
        answer_method: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
            ),
            v.metadata({ examples: ['GET'] }),
          ),
        ),
        answer_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`. Required for inbound calls only.',
            ),
            v.metadata({ examples: ['https://example.com/webhooks/answer'] }),
          ),
        ),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        event_method: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The HTTP method used to send event information to `event_url`. The default value is `POST`. For `voice` type applications only.',
            ),
            v.metadata({ examples: ['POST'] }),
          ),
        ),
        event_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Nexmo sends event information asynchronously to this URL when status changes for `voice` applications. Always required for `voice` applications.',
            ),
            v.metadata({ examples: ['https://example.com/webhooks/event'] }),
          ),
        ),
        inbound_method: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The HTTP method used to send event information to `inbound_url`. The default value is `POST`. For `messages` type applications only.',
            ),
            v.metadata({ examples: ['POST'] }),
          ),
        ),
        inbound_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Nexmo sends a request to this URL when an inbound message is received. Required for `messages` type applications only.',
            ),
            v.metadata({ examples: ['https://example.com/webhooks/inbound'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of your application.'),
          v.metadata({ examples: ['My Application'] }),
        ),
        status_method: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The HTTP method used to send event information to `status_url`. The default value is `POST`. For `messages` type applications only.',
            ),
            v.metadata({ examples: ['POST'] }),
          ),
        ),
        status_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Nexmo sends event information asynchronously to this URL when status changes. Required for `messages` type applications only.',
            ),
            v.metadata({ examples: ['https://example.com/webhooks/status'] }),
          ),
        ),
        type: v.pipe(
          v.picklist(['voice', 'messages']),
          v.description(
            'The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported.',
          ),
          v.metadata({ examples: ['voice'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
