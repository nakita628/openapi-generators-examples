import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OBWriteFile2Schema,
  _201FilePaymentsCreatedResponse,
  _200FilePaymentsFilePaymentIdReadResponse,
  _200FilePaymentsFilePaymentIdReportFileReadResponse,
  _200FilePaymentsFilePaymentIdPaymentDetailsReadResponse,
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

export const filePaymentsHandler = new Hono()
  .post(
    '/file-payments',
    describeRoute({
      tags: ['File Payments'],
      summary: 'Submit a File Payment',
      description:
        'Enables a PISP to instruct the ASPSP to start processing the payments within the file.',
      operationId: 'CreateFilePayments',
      responses: {
        '201': _201FilePaymentsCreatedResponse,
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
    validator('json', toStandardSchemaV1(OBWriteFile2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file-payments/:FilePaymentId',
    describeRoute({
      tags: ['File Payments'],
      summary: 'Get a File Payment by FilePaymentId',
      description: 'Enables a PISP to retrieve the status of a file payment.',
      operationId: 'GetFilePaymentsFilePaymentId',
      responses: {
        '200': _200FilePaymentsFilePaymentIdReadResponse,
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
    validator('param', toStandardSchemaV1(Type.Object({ FilePaymentId: Type.String() }))),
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
    '/file-payments/:FilePaymentId/payment-details',
    describeRoute({
      tags: ['File Payments'],
      summary: 'Get payment details for a File Payment',
      description:
        'Enables a PISP to retrieve detailed information on the status of payments within a File.',
      operationId: 'GetFilePaymentsFilePaymentIdPaymentDetails',
      responses: {
        '200': _200FilePaymentsFilePaymentIdPaymentDetailsReadResponse,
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
    validator('param', toStandardSchemaV1(Type.Object({ FilePaymentId: Type.String() }))),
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
    '/file-payments/:FilePaymentId/report-file',
    describeRoute({
      tags: ['File Payments'],
      summary: "Get a File Payment's Report File",
      description: 'Enables a PISP to download a payment report file from an ASPSP.',
      operationId: 'GetFilePaymentsFilePaymentIdReportFile',
      responses: {
        '200': _200FilePaymentsFilePaymentIdReportFileReadResponse,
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
    validator('param', toStandardSchemaV1(Type.Object({ FilePaymentId: Type.String() }))),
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
