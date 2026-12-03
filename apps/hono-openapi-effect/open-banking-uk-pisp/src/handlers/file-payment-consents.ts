import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  FileSchema,
  OBWriteFileConsent3Schema,
  _201FilePaymentConsentsCreatedResponse,
  _200FilePaymentConsentsConsentIdFileCreatedResponse,
  _200FilePaymentConsentsConsentIdReadResponse,
  _200FilePaymentConsentsConsentIdFileReadResponse,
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

export const filePaymentConsentsHandler = new Hono()
  .post(
    '/file-payment-consents',
    describeRoute({
      tags: ['File Payment Consents'],
      summary: 'Create a File Payment Consent',
      description: 'Enables a PISP to register an intent to initiate a File Payment.',
      operationId: 'CreateFilePaymentConsents',
      responses: {
        '201': _201FilePaymentConsentsCreatedResponse,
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
      security: [{ TPPOAuth2Security: ['payments'] }],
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
          'x-client-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OBWriteFileConsent3Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file-payment-consents/:ConsentId',
    describeRoute({
      tags: ['File Payment Consents'],
      summary: 'Get a File Payment Consent',
      description: 'Enables a PISP to retrieve the status of an intent to initiate a File Payment.',
      operationId: 'GetFilePaymentConsentsConsentId',
      responses: {
        '200': _200FilePaymentConsentsConsentIdReadResponse,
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
          'x-client-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file-payment-consents/:ConsentId/file',
    describeRoute({
      tags: ['File Payment Consents'],
      summary: "Get a File Payment Consent's Uploaded File",
      description: 'Enables a PISP to download a file that has been previously uploaded.',
      operationId: 'GetFilePaymentConsentsConsentIdFile',
      responses: {
        '200': _200FilePaymentConsentsConsentIdFileReadResponse,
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
          'x-client-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file-payment-consents/:ConsentId/file',
    describeRoute({
      tags: ['File Payment Consents'],
      summary: 'Upload a File for a ConsentId',
      description:
        'Enables a PISP to upload a file of payments to the ASPSP for PSU to authenticate.',
      operationId: 'CreateFilePaymentConsentsConsentIdFile',
      responses: {
        '200': _200FilePaymentConsentsConsentIdFileCreatedResponse,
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
      security: [{ TPPOAuth2Security: ['payments'] }],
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
          'x-idempotency-key': Schema.String.check(
            Schema.isPattern(/^(?!\s)(.*)(\S)$/),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ),
          'x-jws-signature': Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
          'x-client-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
