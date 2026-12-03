import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  OBWriteInternational3Schema,
  _201InternationalPaymentsCreatedResponse,
  _200InternationalPaymentsInternationalPaymentIdReadResponse,
  _200InternationalPaymentsInternationalPaymentIdPaymentDetailsReadResponse,
  _400ErrorResponse,
  _401ErrorResponse,
  _403ErrorResponse,
  _404ErrorResponse,
  _405ErrorResponse,
  _406ErrorResponse,
  _415ErrorResponse,
  _422ErrorResponse,
  _429ErrorResponse,
  _500ErrorResponse,
} from '../components'

export const internationalPaymentsHandler = new Hono()
  .post(
    '/international-payments',
    describeRoute({
      tags: ['International Payments'],
      summary: 'Initiate an International Payment',
      description: 'Enables a PISP to initiate an already PSU-approved International Payment.',
      operationId: 'CreateInternationalPayments',
      responses: {
        '201': _201InternationalPaymentsCreatedResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '404': _404ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '415': _415ErrorResponse,
        '422': _422ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['payments'] }],
    }),
    validator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
        'x-jws-signature': v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    validator('json', OBWriteInternational3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/international-payments/:InternationalPaymentId',
    describeRoute({
      tags: ['International Payments'],
      summary: 'Get an International Payment',
      description: 'Enables a PISP to retrieve the status of an International Payment.',
      operationId: 'GetInternationalPaymentsInternationalPaymentId',
      responses: {
        '200': _200InternationalPaymentsInternationalPaymentIdReadResponse,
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
    validator('param', v.object({ InternationalPaymentId: v.string() })),
    validator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/international-payments/:InternationalPaymentId/payment-details',
    describeRoute({
      tags: ['International Payments'],
      summary: 'Get details of an International Payment',
      description:
        'Enables a PISP to retrieve detailed information on the status of an International Payment.',
      operationId: 'GetInternationalPaymentsInternationalPaymentIdPaymentDetails',
      responses: {
        '200': _200InternationalPaymentsInternationalPaymentIdPaymentDetailsReadResponse,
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
    validator('param', v.object({ InternationalPaymentId: v.string() })),
    validator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
