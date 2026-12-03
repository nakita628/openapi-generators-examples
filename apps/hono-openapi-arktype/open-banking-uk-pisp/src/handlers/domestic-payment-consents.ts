import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OBWriteDomesticConsent4Schema,
  _201DomesticPaymentConsentsCreatedResponse,
  _200DomesticPaymentConsentsConsentIdReadResponse,
  _200DomesticPaymentConsentsConsentIdFundsConfirmationReadResponse,
  _400ErrorResponse,
  _401ErrorResponse,
  _403ErrorResponse,
  _405ErrorResponse,
  _406ErrorResponse,
  _415ErrorResponse,
  _422ErrorResponse,
  _429ErrorResponse,
  _500ErrorResponse,
} from '../components'

export const domesticPaymentConsentsHandler = new Hono()
  .post(
    '/domestic-payment-consents',
    describeRoute({
      tags: ['Domestic Payment Consents'],
      summary: 'Create a Domestic Payment Consent',
      description: 'Enables a PISP to register an intent to initiate a Domestic Payment.',
      operationId: 'CreateDomesticPaymentConsents',
      responses: {
        '201': _201DomesticPaymentConsentsCreatedResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '415': _415ErrorResponse,
        '422': _422ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ TPPOAuth2Security: ['payments'] }],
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
        'x-client-id?': 'string',
      }),
    ),
    validator('json', OBWriteDomesticConsent4Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-payment-consents/:ConsentId',
    describeRoute({
      tags: ['Domestic Payment Consents'],
      summary: 'Get a Domestic Payment Consent',
      description:
        'Enables a PISP to retrieve the status of an intent to initiate a Domestic Payment.',
      operationId: 'GetDomesticPaymentConsentsConsentId',
      responses: {
        '200': _200DomesticPaymentConsentsConsentIdReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ TPPOAuth2Security: ['payments'] }],
    }),
    validator('param', type({ ConsentId: 'string' })),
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
        'x-client-id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-payment-consents/:ConsentId/funds-confirmation',
    describeRoute({
      tags: ['Domestic Payment Consents'],
      summary: 'Confirm availability of funds for a Domestic Payment',
      description:
        'Enables a PISP to check whether a PSU has sufficient available funds for a Domestic Payment.',
      operationId: 'GetDomesticPaymentConsentsConsentIdFundsConfirmation',
      responses: {
        '200': _200DomesticPaymentConsentsConsentIdFundsConfirmationReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['payments'] }],
    }),
    validator('param', type({ ConsentId: 'string' })),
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
        'x-client-id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
