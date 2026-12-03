import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OBWriteInternationalStandingOrder4Schema,
  _200InternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsReadResponse,
  _200InternationalStandingOrdersInternationalStandingOrderPaymentIdReadResponse,
  _201InternationalStandingOrdersCreatedResponse,
  _400ErrorResponse,
  _401ErrorResponse,
  _403ErrorResponse,
  _404ErrorResponse,
  _405ErrorResponse,
  _406ErrorResponse,
  _415ErrorResponse,
  _429ErrorResponse,
  _500ErrorResponse,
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

export const internationalStandingOrdersHandler = new Hono()
  .post(
    '/international-standing-orders',
    describeRoute({
      operationId: 'CreateInternationalStandingOrders',
      responses: {
        '201': _201InternationalStandingOrdersCreatedResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '404': _404ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '415': _415ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['payments'] }],
      summary: 'Create International Standing Orders',
      tags: ['International Standing Orders'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-fapi-auth-date': Type.Optional(
            Type.String({
              pattern:
                '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \\d{4} \\d{2}:\\d{2}:\\d{2} (GMT|UTC)$',
            }),
          ),
          'x-fapi-customer-ip-address': Type.Optional(Type.String()),
          'x-fapi-interaction-id': Type.Optional(Type.String()),
          authorization: Type.String(),
          'x-idempotency-key': Type.String({ pattern: '^(?!\\s)(.*)(\\S)$', maxLength: 40 }),
          'x-jws-signature': Type.String(),
          'x-customer-user-agent': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OBWriteInternationalStandingOrder4Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/international-standing-orders/:InternationalStandingOrderPaymentId',
    describeRoute({
      operationId: 'GetInternationalStandingOrdersInternationalStandingOrderPaymentId',
      responses: {
        '200': _200InternationalStandingOrdersInternationalStandingOrderPaymentIdReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '404': _404ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ TPPOAuth2Security: ['payments'] }],
      summary: 'Get International Standing Orders',
      tags: ['International Standing Orders'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ InternationalStandingOrderPaymentId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-fapi-auth-date': Type.Optional(
            Type.String({
              pattern:
                '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \\d{4} \\d{2}:\\d{2}:\\d{2} (GMT|UTC)$',
            }),
          ),
          'x-fapi-customer-ip-address': Type.Optional(Type.String()),
          'x-fapi-interaction-id': Type.Optional(Type.String()),
          authorization: Type.String(),
          'x-customer-user-agent': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/international-standing-orders/:InternationalStandingOrderPaymentId/payment-details',
    describeRoute({
      operationId:
        'GetInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetails',
      responses: {
        '200':
          _200InternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '404': _404ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ TPPOAuth2Security: ['payments'] }],
      summary: 'Get Payment Details',
      tags: ['Payment Details'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ InternationalStandingOrderPaymentId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-fapi-auth-date': Type.Optional(
            Type.String({
              pattern:
                '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \\d{4} \\d{2}:\\d{2}:\\d{2} (GMT|UTC)$',
            }),
          ),
          'x-fapi-customer-ip-address': Type.Optional(Type.String()),
          'x-fapi-interaction-id': Type.Optional(Type.String()),
          authorization: Type.String(),
          'x-customer-user-agent': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
