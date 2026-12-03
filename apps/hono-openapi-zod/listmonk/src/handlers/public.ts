import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.array(
                  z.object({ uuid: z.string().exactOptional(), name: z.string().exactOptional() }),
                ),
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
              schema: resolver(z.object({ has_optin: z.boolean().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.object({
        name: z.string().exactOptional(),
        email: z.string().exactOptional(),
        list_uuids: z.array(z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
