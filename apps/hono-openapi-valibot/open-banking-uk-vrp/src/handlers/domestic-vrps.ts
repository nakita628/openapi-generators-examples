import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        'x-jws-signature': v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
        'payload-version': v.optional(v.pipe(v.string(), v.metadata({ examples: ['3.1.11'] }))),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    validator('json', OBDomesticVRPRequestSchema),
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
    validator('param', v.object({ DomesticVRPId: v.string() })),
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
    validator('param', v.object({ DomesticVRPId: v.string() })),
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
