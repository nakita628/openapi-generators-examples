import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateCheckoutSessionRequestSchema,
  CreateCheckoutSessionResponseSchema,
  SessionResultResponseSchema,
  CheckoutSessionPatchSessionRequestSchema,
  CheckoutSessionPatchSessionResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(CreateCheckoutSessionResponseSchema)),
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
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CreateCheckoutSessionRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(SessionResultResponseSchema)),
              examples: {
                success: { $ref: '#/components/examples/get-sessions-sessionId-success-200' },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sessionId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ sessionResult: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(CheckoutSessionPatchSessionResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sessionId: Type.String() }))),
    validator('json', toStandardSchemaV1(CheckoutSessionPatchSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
