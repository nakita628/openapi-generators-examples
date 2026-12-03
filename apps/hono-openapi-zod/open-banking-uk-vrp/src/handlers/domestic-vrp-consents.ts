import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  OBDomesticVRPConsentRequestSchema,
  OBVRPFundsConfirmationRequestSchema,
  _204VRPConsentsConsentIdDeletedResponse,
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
  _20XOBDomesticVRPConsentResponseResponse,
  _201OBDomesticVRPFundsConfirmationResponseResponse,
} from '../components'

export const domesticVrpConsentsHandler = new Hono()
  .post(
    '/domestic-vrp-consents',
    describeRoute({
      operationId: 'domesticVrpConsentsPost',
      tags: ['Domestic VRP Consents'],
      summary: 'Create a domestic VRP consent',
      description:
        'Enables a PISP to ask an ASPSP to create a new domestic-vrp-consent resource, by sending a copy of the consent to the ASPSP.',
      responses: {
        '201': _20XOBDomesticVRPConsentResponseResponse,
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
    validator('json', OBDomesticVRPConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-vrp-consents/:ConsentId',
    describeRoute({
      operationId: 'domesticVrpConsentsGet',
      tags: ['Domestic VRP Consents'],
      summary: 'Get a Domestic VRP Consent',
      description: 'Enables a PISP to retrieve the status of a Domestic VRP Consent.',
      responses: {
        '200': _20XOBDomesticVRPConsentResponseResponse,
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
        'x-client-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domestic-vrp-consents/:ConsentId',
    describeRoute({
      operationId: 'domesticVrpConsentsPut',
      tags: ['Domestic VRP Consents'],
      summary: 'Replace an existing domestic VRP consent',
      description:
        'Enables a PISP to replace an existing Domestic VRP Consent resource.  \n\nThis endpoint **must** only be used for the migration of Domestic VRP Consent resource data across API Standard versions where the ASPSP supports this PUT function.\n',
      responses: {
        '200': _20XOBDomesticVRPConsentResponseResponse,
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
        'x-idempotency-key': z
          .string()
          .regex(/^(?!\s)(.*)(\S)$/)
          .max(40),
        'x-jws-signature': z.string(),
        'x-customer-user-agent': z.string().exactOptional(),
        'x-client-id': z.string().exactOptional(),
      }),
    ),
    validator('json', OBDomesticVRPConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domestic-vrp-consents/:ConsentId',
    describeRoute({
      operationId: 'domesticVrpConsentsDelete',
      tags: ['Domestic VRP Consents'],
      summary: 'Delete a Domestic VRP Consent',
      description:
        'Enables a PISP to ask an ASPSP to delete a previously consented Domestic VRP Consent resource.',
      responses: {
        '204': _204VRPConsentsConsentIdDeletedResponse,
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
        'x-client-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/domestic-vrp-consents/:ConsentId',
    describeRoute({
      operationId: 'domesticVrpConsentsPatch',
      tags: ['Domestic VRP Consents'],
      summary: 'Update an existing domestic VRP consent',
      description:
        'Enables a PISP to update an existing Domestic VRP Consent resource by submitting a JSON Patch payload.\n\nThis endpoint **must** only be used for the migration of Domestic VRP Consent resource data across API Standard versions where the ASPSP supports this PATCH function.\n',
      responses: {
        '200': _20XOBDomesticVRPConsentResponseResponse,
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
        'x-idempotency-key': z
          .string()
          .regex(/^(?!\s)(.*)(\S)$/)
          .max(40),
        'x-jws-signature': z.string(),
        'x-customer-user-agent': z.string().exactOptional(),
        'x-client-id': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.array(
        z.strictObject({
          op: z
            .enum(['add', 'remove', 'replace', 'move', 'copy', 'test'])
            .meta({ description: 'The operation to perform' }),
          path: z
            .string()
            .meta({
              description:
                'The path to the element to operate on as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
            }),
          from: z
            .string()
            .meta({
              description:
                'The path to move or copy from as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
            })
            .exactOptional(),
          value: z
            .any()
            .meta({
              description:
                'The value to add, replace, or test against. This may be a single string or an array of strings',
            })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domestic-vrp-consents/:ConsentId/funds-confirmation',
    describeRoute({
      operationId: 'domesticVrpConsentsFundsConfirmation',
      tags: ['Domestic VRP Consents'],
      summary: 'Confirm Funds Availability for a Domestic VRP',
      description:
        'Enables a PISP to check whether a PSU has sufficient available funds for a Domestic VRP Payment.',
      responses: {
        '201': _201OBDomesticVRPFundsConfirmationResponseResponse,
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
        'x-jws-signature': z.string(),
        'x-customer-user-agent': z.string().exactOptional(),
        'x-client-id': z.string().exactOptional(),
      }),
    ),
    validator('json', OBVRPFundsConfirmationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
