import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ app_id: v.string() })),
    validator('query', v.object({ api_key: v.string(), api_secret: v.string() })),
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
    validator('param', v.object({ app_id: v.string() })),
    validator(
      'json',
      v.object({
        answer_method: v.pipe(
          v.optional(v.string(), 'GET'),
          v.description(
            'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
          ),
          v.metadata({ examples: ['GET'] }),
        ),
        answer_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`.',
            ),
            v.metadata({ examples: ['https://example.com/webhooks/answer'] }),
          ),
        ),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        event_method: v.pipe(
          v.optional(v.string(), 'POST'),
          v.description(
            'The HTTP method used to send event information to `event_url`. The default value is POST.',
          ),
          v.metadata({ examples: ['POST'] }),
        ),
        event_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'Nexmo sends event information asynchronously to this URL when status changes.',
            ),
            v.metadata({ examples: ['https://example.com/webhooks/event'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of your application.'),
          v.metadata({ examples: ['UpdatedApplication'] }),
        ),
        type: v.pipe(
          v.picklist(['voice', 'messages']),
          v.description(
            "The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported. You  can't change the type of application.",
          ),
          v.metadata({ examples: ['voice'] }),
        ),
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
    validator('param', v.object({ app_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
