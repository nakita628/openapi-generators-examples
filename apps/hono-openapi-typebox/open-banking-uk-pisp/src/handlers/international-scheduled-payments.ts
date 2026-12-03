import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OBWriteInternationalScheduled3Schema,
  _201InternationalScheduledPaymentsCreatedResponse,
  _200InternationalScheduledPaymentsInternationalScheduledPaymentIdReadResponse,
  _200InternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsReadResponse,
  _400ErrorResponse,
  _401ErrorResponse,
  _403ErrorResponse,
  _404ErrorResponse,
  _405ErrorResponse,
  _406ErrorResponse,
  _409ErrorResponse,
  _415ErrorResponse,
  _422ErrorResponse,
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

export const internationalScheduledPaymentsHandler = new Hono()
  .post(
    '/international-scheduled-payments',
    describeRoute({
      tags: ['International Scheduled Payments'],
      summary: 'Initiate an International Scheduled Payment',
      description:
        'Enables a PISP to initiate an already PSU-approved International Scheduled Payment.',
      operationId: 'CreateInternationalScheduledPayments',
      responses: {
        '201': _201InternationalScheduledPaymentsCreatedResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '404': _404ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '409': _409ErrorResponse,
        '415': _415ErrorResponse,
        '422': _422ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['payments'] }],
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
          'x-client-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OBWriteInternationalScheduled3Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/international-scheduled-payments/:InternationalScheduledPaymentId',
    describeRoute({
      tags: ['International Scheduled Payments'],
      summary: 'Get an International Scheduled Payment',
      description: 'Enables a PISP to retrieve the status of an International Scheduled Payment.',
      operationId: 'GetInternationalScheduledPaymentsInternationalScheduledPaymentId',
      responses: {
        '200': _200InternationalScheduledPaymentsInternationalScheduledPaymentIdReadResponse,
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
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ InternationalScheduledPaymentId: Type.String() })),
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
          'x-client-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/international-scheduled-payments/:InternationalScheduledPaymentId/payment-details',
    describeRoute({
      tags: ['International Scheduled Payments'],
      summary: 'Get details of an International Scheduled Payment',
      description:
        'Enables a PISP to retrieve detailed information on the status of an International Scheduled Payment.',
      operationId: 'GetInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetails',
      responses: {
        '200':
          _200InternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsReadResponse,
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
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ InternationalScheduledPaymentId: Type.String() })),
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
          'x-client-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
