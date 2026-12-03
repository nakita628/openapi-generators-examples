import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  _200BeneficiariesReadResponse,
  _400ErrorResponse,
  _401ErrorResponse,
  _403ErrorResponse,
  _404ErrorResponse,
  _405ErrorResponse,
  _406ErrorResponse,
  _429ErrorResponse,
  _500ErrorResponse,
} from '../components'

export const beneficiariesHandler = new Hono().get(
  '/beneficiaries',
  describeRoute({
    tags: ['Beneficiaries'],
    summary: 'Get Beneficiaries',
    description:
      'Enables an AISP to retrieve Beneficiary information for account(s) that the PSU has consented to.',
    operationId: 'GetBeneficiaries',
    responses: {
      '200': _200BeneficiariesReadResponse,
      '400': _400ErrorResponse,
      '401': _401ErrorResponse,
      '403': _403ErrorResponse,
      '404': _404ErrorResponse,
      '405': _405ErrorResponse,
      '406': _406ErrorResponse,
      '429': _429ErrorResponse,
      '500': _500ErrorResponse,
    },
    security: [{ PSUOAuth2Security: ['accounts'] }],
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
      'x-customer-user-agent': v.optional(v.string()),
      'x-client-id': v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
