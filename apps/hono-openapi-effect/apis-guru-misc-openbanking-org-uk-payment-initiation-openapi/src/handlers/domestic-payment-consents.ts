import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OBWriteDomesticConsent4Schema,
  _200DomesticPaymentConsentsConsentIdFundsConfirmationReadResponse,
  _200DomesticPaymentConsentsConsentIdReadResponse,
  _201DomesticPaymentConsentsCreatedResponse,
  _400ErrorResponse,
  _401ErrorResponse,
  _403ErrorResponse,
  _405ErrorResponse,
  _406ErrorResponse,
  _415ErrorResponse,
  _429ErrorResponse,
  _500ErrorResponse,
} from '../components'

export const domesticPaymentConsentsHandler = new Hono()
  .post(
    '/domestic-payment-consents',
    describeRoute({
      operationId: 'CreateDomesticPaymentConsents',
      responses: {
        '201': _201DomesticPaymentConsentsCreatedResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '415': _415ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ TPPOAuth2Security: ['payments'] }],
      summary: 'Create Domestic Payment Consents',
      tags: ['Domestic Payments'],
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OBWriteDomesticConsent4Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-payment-consents/:ConsentId',
    describeRoute({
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
      summary: 'Get Domestic Payment Consents',
      tags: ['Domestic Payments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String }))),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-payment-consents/:ConsentId/funds-confirmation',
    describeRoute({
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
      summary: 'Get Domestic Payment Consents Funds Confirmation',
      tags: ['Domestic Payments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String }))),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
