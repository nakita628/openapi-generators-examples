import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateCheckoutSessionRequestSchema,
  CreateCheckoutSessionResponseSchema,
  SessionResultResponseSchema,
  CheckoutSessionPatchSessionRequestSchema,
  CheckoutSessionPatchSessionResponseSchema,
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
              schema: resolver(Schema.toStandardSchemaV1(CreateCheckoutSessionResponseSchema)),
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateCheckoutSessionRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(SessionResultResponseSchema)),
              examples: {
                success: { $ref: '#/components/examples/get-sessions-sessionId-success-200' },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ sessionResult: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sessions/:sessionId',
    describeRoute({
      tags: ['Payments'],
      summary: 'Update a payment session',
      description:
        "Updates an existing payment session with the `sessionId` specified in the path.\n\nYou can update the session's `amount` and `payable` fields. The session can only be updated if it is not yet payable.",
      operationId: 'patch-sessions-sessionId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CheckoutSessionPatchSessionResponseSchema),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CheckoutSessionPatchSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
