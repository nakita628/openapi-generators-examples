import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  OBFundsConfirmation1Schema,
  _201FundsConfirmationsCreatedResponse,
  _400ErrorResponse,
  _401ErrorResponse,
  _403ErrorResponse,
  _405ErrorResponse,
  _406ErrorResponse,
  _415ErrorResponse,
  _429ErrorResponse,
  _500ErrorResponse,
} from '../components'

export const fundsConfirmationsHandler = new Hono().post(
  '/funds-confirmations',
  describeRoute({
    operationId: 'CreateFundsConfirmations',
    responses: {
      '201': _201FundsConfirmationsCreatedResponse,
      '400': _400ErrorResponse,
      '401': _401ErrorResponse,
      '403': _403ErrorResponse,
      '405': _405ErrorResponse,
      '406': _406ErrorResponse,
      '415': _415ErrorResponse,
      '429': _429ErrorResponse,
      '500': _500ErrorResponse,
    },
    security: [{ PSUOAuth2Security: ['fundsconfirmations'] }],
    summary: 'Create Funds Confirmation',
    tags: ['Funds Confirmations'],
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
      'x-customer-user-agent': z.string().exactOptional(),
    }),
  ),
  validator('json', OBFundsConfirmation1Schema),
  (c) => { throw new Error('Not implemented') },
)
