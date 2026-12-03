import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaymentAmountUpdateRequestSchema,
  PaymentAmountUpdateResponseSchema,
  PaymentCancelRequestSchema,
  PaymentCancelResponseSchema,
  PaymentCaptureRequestSchema,
  PaymentCaptureResponseSchema,
  PaymentDetailsRequestSchema,
  PaymentDetailsResponseSchema,
  PaymentRefundRequestSchema,
  PaymentRefundResponseSchema,
  PaymentRequestSchema,
  PaymentResponseSchema,
  PaymentReversalRequestSchema,
  PaymentReversalResponseSchema,
  ServiceErrorSchema,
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

export const paymentsHandler = new Hono()
  .post(
    '/payments',
    describeRoute({
      tags: ['Payments'],
      summary: 'Start a transaction',
      description:
        'Sends payment parameters (like amount, country, and currency) together with other required input details collected from the shopper. To know more about required parameters for specific payment methods, refer to our [payment method guides](https://docs.adyen.com/payment-methods). \nThe response depends on the [payment flow](https://docs.adyen.com/payment-methods#payment-flow):\n* For a direct flow, the response includes a `pspReference` and a `resultCode` with the payment result, for example **Authorised** or **Refused**. \n* For a redirect or additional action, the response contains an `action` object. ',
      operationId: 'post-payments',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentResponseSchema)),
              examples: {
                'card-3d-secure-2-web': {
                  $ref: '#/components/examples/post-payments-card-3d-secure-2-web-200',
                },
                'card-3d-secure-redirect': {
                  $ref: '#/components/examples/post-payments-card-3d-secure-redirect-200',
                },
                'card-direct': { $ref: '#/components/examples/post-payments-card-direct-200' },
                'card-securedfields': {
                  $ref: '#/components/examples/post-payments-card-securedfields-200',
                },
                'enableOneClick-SF': {
                  $ref: '#/components/examples/post-payments-enableOneClick-SF-200',
                },
                ideal: { $ref: '#/components/examples/post-payments-ideal-200' },
                'on-demand-top-up-from-transfer-instrument': {
                  $ref: '#/components/examples/post-payments-on-demand-top-up-from-transfer-instrument-200',
                },
                'on-demand-top-up-visa': {
                  $ref: '#/components/examples/post-payments-on-demand-top-up-visa-200',
                },
                'split-balanceplatform': {
                  $ref: '#/components/examples/post-payments-split-balanceplatform-200',
                },
                'subscription-first-transaction': {
                  $ref: '#/components/examples/post-payments-subscription-first-transaction-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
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
    validator('json', toStandardSchemaV1(PaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/details',
    describeRoute({
      tags: ['Payments'],
      summary: 'Submit details for a payment',
      description:
        'Submits details for a payment created using `/payments`. This step is only needed when no final state has been reached on the `/payments` request, for example when the shopper was redirected to another page to complete the payment.\n\n',
      operationId: 'post-payments-details',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentDetailsResponseSchema)),
              examples: {
                '00.redirect': {
                  $ref: '#/components/examples/post-payments-details-00.redirect-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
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
    validator('json', toStandardSchemaV1(PaymentDetailsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/amountUpdates',
    describeRoute({
      tags: ['Modifications'],
      summary: 'Update an authorised amount',
      description:
        'Increases or decreases the authorised payment amount and returns a unique reference for this request. You get the outcome of the request asynchronously, in an [**AUTHORISATION_ADJUSTMENT** webhook](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes).\n\nYou can only update authorised amounts that have not yet been [captured](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/captures).\n\nThe amount you specify in the request is the updated amount, which is larger or smaller than the initial authorised amount.\n\nFor more information, refer to [Authorisation adjustment](https://docs.adyen.com/online-payments/adjust-authorisation#use-cases).',
      operationId: 'post-payments-paymentPspReference-amountUpdates',
      responses: {
        '201': {
          description:
            'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentAmountUpdateResponseSchema)),
              examples: {
                'amount-update': {
                  $ref: '#/components/examples/post-payments-paymentPspReference-amountUpdates-amount-update-201',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ paymentPspReference: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(PaymentAmountUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/cancels',
    describeRoute({
      tags: ['Modifications'],
      summary: 'Cancel an authorised payment',
      description:
        "Cancels the authorisation on a payment that has not yet been [captured](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/captures), and returns a unique reference for this request. You get the outcome of the request asynchronously, in a [**CANCELLATION** webhook](https://docs.adyen.com/online-payments/cancel#cancellation-webhook).\n\nIf you want to cancel a payment but don't have the [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference), use the [`/cancels`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/cancels) endpoint instead.\n\nIf you want to cancel a payment but are not sure whether it has been captured, use the [`/payments/{paymentPspReference}/reversals`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/reversals) endpoint instead.\n\nFor more information, refer to [Cancel](https://docs.adyen.com/online-payments/cancel).",
      operationId: 'post-payments-paymentPspReference-cancels',
      responses: {
        '201': {
          description:
            'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentCancelResponseSchema)),
              examples: {
                'cancel-with-psp-reference': {
                  $ref: '#/components/examples/post-payments-paymentPspReference-cancels-cancel-with-psp-reference-201',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ paymentPspReference: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(PaymentCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/captures',
    describeRoute({
      tags: ['Modifications'],
      summary: 'Capture an authorised payment',
      description:
        " Captures an authorised payment and returns a unique reference for this request. You get the outcome of the request asynchronously, in a [**CAPTURE** webhook](https://docs.adyen.com/online-payments/capture#capture-notification).\n\nYou can capture either the full authorised amount or a part of the authorised amount. By default, any unclaimed amount after a partial capture gets cancelled. This does not apply if you enabled multiple partial captures on your account and the payment method supports multiple partial captures. \n\n[Automatic capture](https://docs.adyen.com/online-payments/capture#automatic-capture) is the default setting for most payment methods. In these cases, you don't need to make capture requests. However, making capture requests for payments that are captured automatically does not result in double charges.\n\nFor more information, refer to [Capture](https://docs.adyen.com/online-payments/capture).",
      operationId: 'post-payments-paymentPspReference-captures',
      responses: {
        '201': {
          description:
            'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentCaptureResponseSchema)),
              examples: {
                capture: {
                  $ref: '#/components/examples/post-payments-paymentPspReference-captures-capture-201',
                },
                'split-balanceplatform': {
                  $ref: '#/components/examples/post-payments-paymentPspReference-captures-split-balanceplatform-201',
                },
                'split-classic': {
                  $ref: '#/components/examples/post-payments-paymentPspReference-captures-split-classic-201',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ paymentPspReference: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(PaymentCaptureRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/refunds',
    describeRoute({
      tags: ['Modifications'],
      summary: 'Refund a captured payment',
      description:
        "Refunds a payment that has been [captured](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/captures), and returns a unique reference for this request. You get the outcome of the request asynchronously, in a [**REFUND** webhook](https://docs.adyen.com/online-payments/refund#refund-webhook).\n\nYou can refund either the full captured amount or a part of the captured amount. You can also perform multiple partial refunds, as long as their sum doesn't exceed the captured amount.\n\n> Some payment methods do not support partial refunds. To learn if a payment method supports partial refunds, refer to the payment method page such as [cards](https://docs.adyen.com/payment-methods/cards#supported-cards), [iDEAL](https://docs.adyen.com/payment-methods/ideal), or [Klarna](https://docs.adyen.com/payment-methods/klarna). \n\nIf you want to refund a payment but are not sure whether it has been captured, use the [`/payments/{paymentPspReference}/reversals`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/reversals) endpoint instead.\n\nFor more information, refer to [Refund](https://docs.adyen.com/online-payments/refund).",
      operationId: 'post-payments-paymentPspReference-refunds',
      responses: {
        '201': {
          description:
            'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentRefundResponseSchema)),
              examples: {
                refund: {
                  $ref: '#/components/examples/post-payments-paymentPspReference-refunds-refund-201',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ paymentPspReference: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(PaymentRefundRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/reversals',
    describeRoute({
      tags: ['Modifications'],
      summary: 'Refund or cancel a payment',
      description:
        '[Refunds](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/refunds) a payment if it has already been captured, and [cancels](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/cancels) a payment if it has not yet been captured. Returns a unique reference for this request. You get the outcome of the request asynchronously, in a [**CANCEL_OR_REFUND** webhook](https://docs.adyen.com/online-payments/reversal/#cancel-or-refund-webhook).\n\nThe reversed amount is always the full payment amount.\n> Do not use this request for payments that involve multiple partial captures.\n\nFor more information, refer to [Reversal](https://docs.adyen.com/online-payments/reversal).',
      operationId: 'post-payments-paymentPspReference-reversals',
      responses: {
        '201': {
          description:
            'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentReversalResponseSchema)),
              examples: {
                reversal: {
                  $ref: '#/components/examples/post-payments-paymentPspReference-reversals-reversal-201',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ paymentPspReference: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(PaymentReversalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
