import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ app_id: 'string' })),
    validator('query', type({ api_key: 'string', api_secret: 'string' })),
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
    validator('param', type({ app_id: 'string' })),
    validator(
      'json',
      type({
        'answer_method?': type('string').describe(
          'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
        ),
        'answer_url?': type('string.url').describe(
          'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`.',
        ),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        'event_method?': type('string').describe(
          'The HTTP method used to send event information to `event_url`. The default value is POST.',
        ),
        'event_url?': type('string.url').describe(
          'Nexmo sends event information asynchronously to this URL when status changes.',
        ),
        name: type('string').describe('The name of your application.'),
        type: type("'voice' | 'messages'").describe(
          "The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported. You  can't change the type of application.",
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
    validator('param', type({ app_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
