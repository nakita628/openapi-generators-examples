import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const publicHandler = new Hono()
  .get(
    '/public/lists',
    describeRoute({
      description: 'returns the list of public lists with minimal fields',
      operationId: 'getPublicLists',
      tags: ['Public'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(type(type({ 'uuid?': 'string', 'name?': 'string' })).array()),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/subscription',
    describeRoute({
      description:
        'Requires app.enable_public_subscription_api (disabled by default). Independent of the public subscription page and does not enforce CAPTCHA. Configure rate limits or access restrictions at your reverse proxy as needed.',
      operationId: 'handlePublicSubscription',
      tags: ['Public'],
      responses: {
        '200': {
          description: 'response',
          content: { 'application/json': { schema: resolver(type({ 'has_optin?': 'boolean' })) } },
        },
      },
    }),
    validator('json', type({ 'name?': 'string', 'email?': 'string', 'list_uuids?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
