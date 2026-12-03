import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        'x-idempotency-key': type('string')
          .and(/^(?!\s)(.*)(\S)$/)
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'x-jws-signature': 'string',
        'x-customer-user-agent?': 'string',
        'x-client-id?': 'string',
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
        'x-idempotency-key': type('string')
          .and(/^(?!\s)(.*)(\S)$/)
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'x-jws-signature': 'string',
        'x-customer-user-agent?': 'string',
        'x-client-id?': 'string',
      }),
    ),
    validator(
      'json',
      type(
        type({
          op: type("'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'").describe(
            'The operation to perform',
          ),
          path: type('string').describe(
            'The path to the element to operate on as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
          ),
          'from?': type('string').describe(
            'The path to move or copy from as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
          ),
          'value?': type('unknown').describe(
            'The value to add, replace, or test against. This may be a single string or an array of strings',
          ),
          '+': 'reject',
        }),
      ).array(),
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
        'x-jws-signature': 'string',
        'x-customer-user-agent?': 'string',
        'x-client-id?': 'string',
      }),
    ),
    validator('json', OBVRPFundsConfirmationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
