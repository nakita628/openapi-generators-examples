import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        api_key: z.string(),
        api_secret: z.string(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        page_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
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
      z.object({
        answer_method: z
          .string()
          .meta({
            description:
              'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
            examples: ['GET'],
          })
          .exactOptional(),
        answer_url: z
          .string()
          .meta({
            description:
              'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`. Required for inbound calls only.',
            examples: ['https://example.com/webhooks/answer'],
          })
          .exactOptional(),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        event_method: z
          .string()
          .meta({
            description:
              'The HTTP method used to send event information to `event_url`. The default value is `POST`. For `voice` type applications only.',
            examples: ['POST'],
          })
          .exactOptional(),
        event_url: z
          .string()
          .meta({
            description:
              'Nexmo sends event information asynchronously to this URL when status changes for `voice` applications. Always required for `voice` applications.',
            examples: ['https://example.com/webhooks/event'],
          })
          .exactOptional(),
        inbound_method: z
          .string()
          .meta({
            description:
              'The HTTP method used to send event information to `inbound_url`. The default value is `POST`. For `messages` type applications only.',
            examples: ['POST'],
          })
          .exactOptional(),
        inbound_url: z
          .string()
          .meta({
            description:
              'Nexmo sends a request to this URL when an inbound message is received. Required for `messages` type applications only.',
            examples: ['https://example.com/webhooks/inbound'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of your application.', examples: ['My Application'] }),
        status_method: z
          .string()
          .meta({
            description:
              'The HTTP method used to send event information to `status_url`. The default value is `POST`. For `messages` type applications only.',
            examples: ['POST'],
          })
          .exactOptional(),
        status_url: z
          .string()
          .meta({
            description:
              'Nexmo sends event information asynchronously to this URL when status changes. Required for `messages` type applications only.',
            examples: ['https://example.com/webhooks/status'],
          })
          .exactOptional(),
        type: z
          .enum(['voice', 'messages'])
          .meta({
            description:
              'The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported.',
            examples: ['voice'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
