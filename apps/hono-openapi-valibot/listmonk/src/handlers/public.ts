import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              schema: resolver(
                v.array(v.partial(v.object({ uuid: v.string(), name: v.string() }))),
              ),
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
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ has_optin: v.boolean() }))),
            },
          },
        },
      },
    }),
    validator(
      'json',
      v.partial(v.object({ name: v.string(), email: v.string(), list_uuids: v.array(v.string()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
