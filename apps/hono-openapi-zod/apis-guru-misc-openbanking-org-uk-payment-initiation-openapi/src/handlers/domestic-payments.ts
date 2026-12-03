import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  OBWriteDomestic2Schema,
  _200DomesticPaymentsDomesticPaymentIdPaymentDetailsReadResponse,
  _200DomesticPaymentsDomesticPaymentIdReadResponse,
  _201DomesticPaymentsCreatedResponse,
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

export const domesticPaymentsHandler = new Hono()
  .post(
    '/domestic-payments',
    describeRoute({
      operationId: 'CreateDomesticPayments',
      responses: {
        '201': _201DomesticPaymentsCreatedResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '415': _415ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['payments'] }],
      summary: 'Create Domestic Payments',
      tags: ['Domestic Payments'],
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
    validator('json', OBWriteDomestic2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-payments/:DomesticPaymentId',
    describeRoute({
      operationId: 'GetDomesticPaymentsDomesticPaymentId',
      responses: {
        '200': _200DomesticPaymentsDomesticPaymentIdReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ TPPOAuth2Security: ['payments'] }],
      summary: 'Get Domestic Payments',
      tags: ['Domestic Payments'],
    }),
    validator('param', z.object({ DomesticPaymentId: z.string() })),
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
    '/domestic-payments/:DomesticPaymentId/payment-details',
    describeRoute({
      operationId: 'GetDomesticPaymentsDomesticPaymentIdPaymentDetails',
      responses: {
        '200': _200DomesticPaymentsDomesticPaymentIdPaymentDetailsReadResponse,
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
    validator('param', z.object({ DomesticPaymentId: z.string() })),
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
