import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  _200TransactionsReadResponse,
  _400ErrorResponse,
  _401ErrorResponse,
  _403ErrorResponse,
  _404ErrorResponse,
  _405ErrorResponse,
  _406ErrorResponse,
  _429ErrorResponse,
  _500ErrorResponse,
} from '../components'

export const transactionsHandler = new Hono().get(
  '/transactions',
  describeRoute({
    tags: ['Transactions'],
    summary: 'Get Transactions',
    description:
      'Enables an AISP to retrieve transaction information for account(s) that the PSU has consented to.',
    operationId: 'GetTransactions',
    responses: {
      '200': _200TransactionsReadResponse,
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
    'query',
    z.object({
      fromBookingDateTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2026-01-01T00:00:00'] })
        .exactOptional(),
      toBookingDateTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2026-12-31T23:59:59'] })
        .exactOptional(),
    }),
  ),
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
