import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OBDomesticVRPRequestSchema,
  _400ErrorResponse,
  _401ErrorResponse,
  _403ErrorResponse,
  _405ErrorResponse,
  _406ErrorResponse,
  _409ErrorResponse,
  _415ErrorResponse,
  _422ErrorResponse,
  _429ErrorResponse,
  InternalErrorResponse,
  _20XOBDomesticVRPResponseResponse,
  _20XOBDomesticVRPRequestDetailResponseResponse,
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

export const domesticVrpsHandler = new Hono()
  .post(
    '/domestic-vrps',
    describeRoute({
      operationId: 'domesticVrpPost',
      tags: ['Domestic VRPs'],
      summary: 'Initiate a Domestic VRP',
      description:
        'Enables a PISP to initiate a Domestic VRP transaction under an already PSU-approved Domestic VRP Consent.',
      responses: {
        '201': _20XOBDomesticVRPResponseResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '409': _409ErrorResponse,
        '415': _415ErrorResponse,
        '422': _422ErrorResponse,
        '429': _429ErrorResponse,
        '500': InternalErrorResponse,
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
          'x-jws-signature': Type.String(),
          'x-customer-user-agent': Type.Optional(Type.String()),
          'x-idempotency-key': Type.String({ pattern: '^(?!\\s)(.*)(\\S)$', maxLength: 40 }),
          'payload-version': Type.Optional(Type.String({ examples: ['3.1.11'] })),
          'x-client-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OBDomesticVRPRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-vrps/:DomesticVRPId',
    describeRoute({
      operationId: 'domesticVrpGet',
      tags: ['Domestic VRPs'],
      summary: 'Get a Domestic VRP',
      description: 'Enables a PISP to retrieve the status of a Domestic VRP transaction.',
      responses: {
        '200': _20XOBDomesticVRPResponseResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '415': _415ErrorResponse,
        '429': _429ErrorResponse,
        '500': InternalErrorResponse,
      },
      security: [{ TPPOAuth2Security: ['payments'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ DomesticVRPId: Type.String() }))),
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
  .get(
    '/domestic-vrps/:DomesticVRPId/payment-details',
    describeRoute({
      operationId: 'domesticVrpPaymentDetailsGet',
      tags: ['Domestic VRPs'],
      summary: 'Get details of a Domestic VRP Payment',
      description:
        'Enables a PISP to retrieve detailed information on the status of a Domestic VRP transaction.',
      responses: {
        '200': _20XOBDomesticVRPRequestDetailResponseResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '415': _415ErrorResponse,
        '429': _429ErrorResponse,
        '500': InternalErrorResponse,
      },
      security: [{ TPPOAuth2Security: ['payments'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ DomesticVRPId: Type.String() }))),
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
