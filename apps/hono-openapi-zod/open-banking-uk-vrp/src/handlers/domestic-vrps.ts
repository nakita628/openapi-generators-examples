import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
        'x-idempotency-key': z
          .string()
          .regex(/^(?!\s)(.*)(\S)$/)
          .max(40),
        'payload-version': z
          .string()
          .meta({ examples: ['3.1.11'] })
          .exactOptional(),
        'x-client-id': z.string().exactOptional(),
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
    validator('param', z.object({ DomesticVRPId: z.string() })),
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
    validator('param', z.object({ DomesticVRPId: z.string() })),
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
