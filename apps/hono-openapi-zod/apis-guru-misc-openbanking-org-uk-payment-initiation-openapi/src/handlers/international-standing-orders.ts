import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-fapi-auth-date': z
          .string()
          .regex(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          )
          .exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        authorization: z.string(),
        'x-idempotency-key': z
          .string()
          .regex(/^(?!\s)(.*)(\S)$/)
          .max(40),
        'x-jws-signature': z.string(),
        'x-customer-user-agent': z.string().exactOptional(),
      }),
    ),
    validator('json', OBWriteInternationalStandingOrder4Schema),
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
    validator('param', z.object({ InternationalStandingOrderPaymentId: z.string() })),
    validator(
      'header',
      z.object({
        'x-fapi-auth-date': z
          .string()
          .regex(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          )
          .exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        authorization: z.string(),
        'x-customer-user-agent': z.string().exactOptional(),
      }),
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
    validator('param', z.object({ InternationalStandingOrderPaymentId: z.string() })),
    validator(
      'header',
      z.object({
        'x-fapi-auth-date': z
          .string()
          .regex(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          )
          .exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        authorization: z.string(),
        'x-customer-user-agent': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
