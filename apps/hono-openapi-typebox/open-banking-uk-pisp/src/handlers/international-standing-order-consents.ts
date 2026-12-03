import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OBWriteInternationalStandingOrderConsent6Schema,
  _201InternationalStandingOrderConsentsCreatedResponse,
  _200InternationalStandingOrderConsentsConsentIdReadResponse,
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const internationalStandingOrderConsentsHandler = new Hono()
  .post(
    '/international-standing-order-consents',
    describeRoute({
      tags: ['International Standing Orders Consents'],
      summary: 'Create an International Standing Order Consent',
      description:
        'Enables a PISP to register an intent to initiate an International Standing Order arrangement.',
      operationId: 'CreateInternationalStandingOrderConsents',
      responses: {
        '201': _201InternationalStandingOrderConsentsCreatedResponse,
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
      toStandardSchemaV1(
        Type.Object({
          'x-fapi-auth-date': Type.Optional(
            Type.String({
              pattern:
                '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \\d{4} \\d{2}:\\d{2}:\\d{2} (GMT|UTC)$',
            }),
          ),
          'x-fapi-customer-ip-address': Type.Optional(Type.String()),
          'x-fapi-interaction-id': Type.Optional(Type.String()),
          authorization: Type.String(),
          'x-idempotency-key': Type.String({ pattern: '^(?!\\s)(.*)(\\S)$', maxLength: 40 }),
          'x-jws-signature': Type.String(),
          'x-customer-user-agent': Type.Optional(Type.String()),
          'x-client-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OBWriteInternationalStandingOrderConsent6Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/international-standing-order-consents/:ConsentId',
    describeRoute({
      tags: ['International Standing Orders Consents'],
      summary: 'Get an International Standing Order Consent',
      description:
        'Enables a PISP to retrieve the status of an intent to initiate an International Standing Order arrangement.',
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
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ConsentId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-fapi-auth-date': Type.Optional(
            Type.String({
              pattern:
                '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \\d{4} \\d{2}:\\d{2}:\\d{2} (GMT|UTC)$',
            }),
          ),
          'x-fapi-customer-ip-address': Type.Optional(Type.String()),
          'x-fapi-interaction-id': Type.Optional(Type.String()),
          authorization: Type.String(),
          'x-customer-user-agent': Type.Optional(Type.String()),
          'x-client-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
