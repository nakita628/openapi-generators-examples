import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OBWriteDomesticScheduled2Schema,
  _201DomesticScheduledPaymentsCreatedResponse,
  _200DomesticScheduledPaymentsDomesticScheduledPaymentIdReadResponse,
  _200DomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsReadResponse,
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

export const domesticScheduledPaymentsHandler = new Hono()
  .post(
    '/domestic-scheduled-payments',
    describeRoute({
      tags: ['Domestic Scheduled Payments'],
      summary: 'Initiate a Domestic Scheduled Payment',
      description: 'Enables a PISP to initiate an already PSU-approved Domestic Scheduled Payment.',
      operationId: 'CreateDomesticScheduledPayments',
      responses: {
        '201': _201DomesticScheduledPaymentsCreatedResponse,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-idempotency-key': Schema.String.check(
            Schema.isPattern(/^(?!\s)(.*)(\S)$/),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ),
          'x-jws-signature': Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
          'x-client-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OBWriteDomesticScheduled2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-scheduled-payments/:DomesticScheduledPaymentId',
    describeRoute({
      tags: ['Domestic Scheduled Payments'],
      summary: 'Get a Domestic Scheduled Payment',
      description: 'Enables a PISP to retrieve the status of a Domestic Scheduled Payment.',
      operationId: 'GetDomesticScheduledPaymentsDomesticScheduledPaymentId',
      responses: {
        '200': _200DomesticScheduledPaymentsDomesticScheduledPaymentIdReadResponse,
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
      Schema.toStandardSchemaV1(Schema.Struct({ DomesticScheduledPaymentId: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
          'x-client-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-scheduled-payments/:DomesticScheduledPaymentId/payment-details',
    describeRoute({
      tags: ['Domestic Scheduled Payments'],
      summary: 'Get details of a Domestic Scheduled Payment',
      description:
        'Enables a PISP to retrieve detailed information on the status of a Domestic Scheduled Payment.',
      operationId: 'GetDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetails',
      responses: {
        '200': _200DomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsReadResponse,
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
      Schema.toStandardSchemaV1(Schema.Struct({ DomesticScheduledPaymentId: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
          'x-client-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
