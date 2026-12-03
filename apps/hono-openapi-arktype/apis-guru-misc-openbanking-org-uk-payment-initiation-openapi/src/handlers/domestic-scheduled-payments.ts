import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OBWriteDomesticScheduled2Schema,
  _200DomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsReadResponse,
  _200DomesticScheduledPaymentsDomesticScheduledPaymentIdReadResponse,
  _201DomesticScheduledPaymentsCreatedResponse,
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

export const domesticScheduledPaymentsHandler = new Hono()
  .post(
    '/domestic-scheduled-payments',
    describeRoute({
      operationId: 'CreateDomesticScheduledPayments',
      responses: {
        '201': _201DomesticScheduledPaymentsCreatedResponse,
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
      summary: 'Create Domestic Scheduled Payments',
      tags: ['Domestic Scheduled Payments'],
    }),
    validator(
      'header',
      type({
        'x-fapi-auth-date?': type('string').and(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        authorization: 'string',
        'x-idempotency-key': type('string')
          .and(/^(?!\s)(.*)(\S)$/)
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'x-jws-signature': 'string',
        'x-customer-user-agent?': 'string',
      }),
    ),
    validator('json', OBWriteDomesticScheduled2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-scheduled-payments/:DomesticScheduledPaymentId',
    describeRoute({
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
      summary: 'Get Domestic Scheduled Payments',
      tags: ['Domestic Scheduled Payments'],
    }),
    validator('param', type({ DomesticScheduledPaymentId: 'string' })),
    validator(
      'header',
      type({
        'x-fapi-auth-date?': type('string').and(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        authorization: 'string',
        'x-customer-user-agent?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-scheduled-payments/:DomesticScheduledPaymentId/payment-details',
    describeRoute({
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
      summary: 'Get Payment Details',
      tags: ['Payment Details'],
    }),
    validator('param', type({ DomesticScheduledPaymentId: 'string' })),
    validator(
      'header',
      type({
        'x-fapi-auth-date?': type('string').and(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        authorization: 'string',
        'x-customer-user-agent?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
