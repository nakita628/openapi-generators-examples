import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  _200ScheduledPaymentsReadResponse,
  _400ErrorResponse,
  _401ErrorResponse,
  _403ErrorResponse,
  _404ErrorResponse,
  _405ErrorResponse,
  _406ErrorResponse,
  _429ErrorResponse,
  _500ErrorResponse,
} from '../components'

export const scheduledPaymentsHandler = new Hono().get(
  '/scheduled-payments',
  describeRoute({
    tags: ['Scheduled Payments'],
    summary: 'Get Scheduled Payments',
    description:
      'Enables an AISP to retrieve Scheduled Payment information for account(s) that the PSU has consented to.',
    operationId: 'GetScheduledPayments',
    responses: {
      '200': _200ScheduledPaymentsReadResponse,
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
