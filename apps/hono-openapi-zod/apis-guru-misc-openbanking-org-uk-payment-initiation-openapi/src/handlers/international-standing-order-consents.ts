import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  OBWriteInternationalStandingOrderConsent6Schema,
  _200InternationalStandingOrderConsentsConsentIdReadResponse,
  _201InternationalStandingOrderConsentsCreatedResponse,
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

export const internationalStandingOrderConsentsHandler = new Hono()
  .post(
    '/international-standing-order-consents',
    describeRoute({
      operationId: 'CreateInternationalStandingOrderConsents',
      responses: {
        '201': _201InternationalStandingOrderConsentsCreatedResponse,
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
      security: [{ TPPOAuth2Security: ['payments'] }],
      summary: 'Create International Standing Order Consents',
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
    validator('json', OBWriteInternationalStandingOrderConsent6Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/international-standing-order-consents/:ConsentId',
    describeRoute({
      operationId: 'GetInternationalStandingOrderConsentsConsentId',
      responses: {
        '200': _200InternationalStandingOrderConsentsConsentIdReadResponse,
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
      summary: 'Get International Standing Order Consents',
      tags: ['International Standing Orders'],
    }),
    validator('param', z.object({ ConsentId: z.string() })),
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
