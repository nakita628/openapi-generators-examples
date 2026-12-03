import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ApiKeySchema, ApiSecretSchema, ApplicationSchema } from '../components'

export const appIdHandler = new Hono()
  .get(
    '/:app_id',
    describeRoute({
      description: 'You use a `GET` request to retrieve details about a single application.',
      operationId: 'retrieveApplication',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApplicationSchema) } },
          description: 'OK',
        },
      },
      summary: 'Retrieve Application',
    }),
    validator('param', z.object({ app_id: z.string() })),
    validator('query', z.object({ api_key: z.string(), api_secret: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:app_id',
    describeRoute({
      description: 'You use a `PUT` request to update an existing application.',
      operationId: 'updateApplication',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApplicationSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update Application',
    }),
    validator('param', z.object({ app_id: z.string() })),
    validator(
      'json',
      z.object({
        answer_method: z
          .string()
          .default('GET')
          .meta({
            description:
              'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
            examples: ['GET'],
          })
          .exactOptional(),
        answer_url: z
          .url()
          .meta({
            description:
              'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`.',
            examples: ['https://example.com/webhooks/answer'],
          })
          .exactOptional(),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        event_method: z
          .string()
          .default('POST')
          .meta({
            description:
              'The HTTP method used to send event information to `event_url`. The default value is POST.',
            examples: ['POST'],
          })
          .exactOptional(),
        event_url: z
          .url()
          .meta({
            description:
              'Nexmo sends event information asynchronously to this URL when status changes.',
            examples: ['https://example.com/webhooks/event'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of your application.', examples: ['UpdatedApplication'] }),
        type: z
          .enum(['voice', 'messages'])
          .meta({
            description:
              "The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported. You  can't change the type of application.",
            examples: ['voice'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:app_id',
    describeRoute({
      description: 'You use a `DELETE` request to delete a single application.',
      operationId: 'deleteApplication',
      responses: { '204': { description: 'No content' } },
      summary: 'Destroy Application',
    }),
    validator('param', z.object({ app_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
