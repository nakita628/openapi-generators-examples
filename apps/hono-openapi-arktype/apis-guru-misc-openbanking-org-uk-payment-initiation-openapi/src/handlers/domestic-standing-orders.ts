import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OBWriteDomesticStandingOrder3Schema,
  _200DomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsReadResponse,
  _200DomesticStandingOrdersDomesticStandingOrderIdReadResponse,
  _201DomesticStandingOrdersCreatedResponse,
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

export const domesticStandingOrdersHandler = new Hono()
  .post(
    '/domestic-standing-orders',
    describeRoute({
      operationId: 'CreateDomesticStandingOrders',
      responses: {
        '201': _201DomesticStandingOrdersCreatedResponse,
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
      summary: 'Create Domestic Standing Orders',
      tags: ['Domestic Standing Orders'],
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
    validator('json', OBWriteDomesticStandingOrder3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-standing-orders/:DomesticStandingOrderId',
    describeRoute({
      operationId: 'GetDomesticStandingOrdersDomesticStandingOrderId',
      responses: {
        '200': _200DomesticStandingOrdersDomesticStandingOrderIdReadResponse,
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
      summary: 'Get Domestic Standing Orders',
      tags: ['Domestic Standing Orders'],
    }),
    validator('param', type({ DomesticStandingOrderId: 'string' })),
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
    '/domestic-standing-orders/:DomesticStandingOrderId/payment-details',
    describeRoute({
      operationId: 'GetDomesticStandingOrdersDomesticStandingOrderIdPaymentDetails',
      responses: {
        '200': _200DomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsReadResponse,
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
    validator('param', type({ DomesticStandingOrderId: 'string' })),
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
