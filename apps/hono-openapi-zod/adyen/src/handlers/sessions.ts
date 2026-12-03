import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateCheckoutSessionRequestSchema,
  CreateCheckoutSessionResponseSchema,
  SessionResultResponseSchema,
} from '../components'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    describeRoute({
      tags: ['Payments'],
      summary: 'Create a payment session',
      description:
        'Creates a payment session for [Drop-in](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow/?platform=Web&integration=Drop-in), [Components](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow/?platform=Web&integration=Components), and [Hosted Checkout](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow/?platform=Web&integration=Hosted+Checkout) integrations.\n\nThe response contains encrypted payment session data. The front end then uses the session data to make any required server-side calls for the payment flow.\n\nYou get the payment outcome asynchronously, in an [AUTHORISATION](https://docs.adyen.com/api-explorer/#/Webhooks/latest/post/AUTHORISATION) webhook.',
      operationId: 'post-sessions',
      responses: {
        '201': {
          description:
            'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(CreateCheckoutSessionResponseSchema),
              examples: {
                '00.success': { $ref: '#/components/examples/post-sessions-00.success-201' },
                '01.klarna': { $ref: '#/components/examples/post-sessions-01.klarna-201' },
                enableOneClick: { $ref: '#/components/examples/post-sessions-enableOneClick-201' },
                split: { $ref: '#/components/examples/post-sessions-split-201' },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    validator('json', CreateCheckoutSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:sessionId',
    describeRoute({
      tags: ['Payments'],
      summary: 'Get the result of a payment session',
      description:
        'Returns the status of the payment session with the `sessionId` and `sessionResult` specified in the path.',
      operationId: 'get-sessions-sessionId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(SessionResultResponseSchema),
              examples: {
                success: { $ref: '#/components/examples/get-sessions-sessionId-success-200' },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ sessionId: z.string() })),
    validator('query', z.object({ sessionResult: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
