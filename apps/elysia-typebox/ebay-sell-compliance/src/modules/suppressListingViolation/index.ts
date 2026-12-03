import { Elysia, t } from 'elysia'
import { SuppressViolationRequestSchema } from '../../components/schemas'
import { SuppressListingViolationModel } from './model'

export const suppressListingViolation = new Elysia()
  .model({ SuppressViolationRequest: SuppressViolationRequestSchema })
  .post('/suppress_listing_violation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SuppressViolationRequest',
    response: { 204: t.Void(), 400: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['listing_violation'],
      description:
        'This call suppresses a listing violation for a specific listing. Only listing violations in the AT_RISK state (returned in the violations.complianceState field of the getListingViolations call) can be suppressed. Note: At this time, the suppressViolation call only supports the suppressing of ASPECTS_ADOPTION listing violations in the AT_RISK state. In the future, it is possible that this method can be used to suppress other listing violation types. A successful call returns a http status code of 204 Success. There is no response payload. If the call is not successful, an error code will be returned stating the issue.',
      operationId: 'suppressViolation',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.inventory'] }],
    },
  })
