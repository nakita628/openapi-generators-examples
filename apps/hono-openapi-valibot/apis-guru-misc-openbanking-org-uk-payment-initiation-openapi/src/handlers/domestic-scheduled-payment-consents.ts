import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  OBWriteDomesticScheduledConsent4Schema,
  _200DomesticScheduledPaymentConsentsConsentIdReadResponse,
  _201DomesticScheduledPaymentConsentsCreatedResponse,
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

export const domesticScheduledPaymentConsentsHandler = new Hono()
  .post(
    '/domestic-scheduled-payment-consents',
    describeRoute({
      operationId: 'CreateDomesticScheduledPaymentConsents',
      responses: {
        '201': _201DomesticScheduledPaymentConsentsCreatedResponse,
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
      summary: 'Create Domestic Scheduled Payment Consents',
      tags: ['Domestic Scheduled Payments'],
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
      }),
    ),
    validator('json', OBWriteDomesticScheduledConsent4Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-scheduled-payment-consents/:ConsentId',
    describeRoute({
      operationId: 'GetDomesticScheduledPaymentConsentsConsentId',
      responses: {
        '200': _200DomesticScheduledPaymentConsentsConsentIdReadResponse,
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
      summary: 'Get Domestic Scheduled Payment Consents',
      tags: ['Domestic Scheduled Payments'],
    }),
    validator('param', v.object({ ConsentId: v.string() })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
