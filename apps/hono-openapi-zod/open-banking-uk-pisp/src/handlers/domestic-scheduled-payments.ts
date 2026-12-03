import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
        'x-client-id': z.string().exactOptional(),
      }),
    ),
    validator('json', OBWriteDomesticScheduled2Schema),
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
    validator('param', z.object({ DomesticScheduledPaymentId: z.string() })),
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
        'x-client-id': z.string().exactOptional(),
      }),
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
    validator('param', z.object({ DomesticScheduledPaymentId: z.string() })),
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
        'x-client-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
