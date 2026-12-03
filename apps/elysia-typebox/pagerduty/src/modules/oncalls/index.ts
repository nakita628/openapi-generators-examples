import { Elysia } from 'elysia'
import {
  EscalationPolicyReferenceSchema,
  OncallSchema,
  PaginationSchema,
  ReferenceSchema,
  ScheduleReferenceSchema,
  UserReferenceSchema,
  V3ScheduleReferenceSchema,
} from '../../components/schemas'
import { OncallsModel } from './model'

export const oncalls = new Elysia()
  .model({
    EscalationPolicyReference: EscalationPolicyReferenceSchema,
    Oncall: OncallSchema,
    Pagination: PaginationSchema,
    Reference: ReferenceSchema,
    ScheduleReference: ScheduleReferenceSchema,
    UserReference: UserReferenceSchema,
    V3ScheduleReference: V3ScheduleReferenceSchema,
  })
  .get('/oncalls', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OncallsModel.listOnCallsQuery,
    headers: OncallsModel.listOnCallsHeaders,
    response: {
      200: OncallsModel.listOnCallsResponse200,
      400: OncallsModel.listOnCallsResponse400,
      401: OncallsModel.listOnCallsResponse401,
      403: OncallsModel.listOnCallsResponse403,
      429: OncallsModel.listOnCallsResponse429,
    },
    detail: {
      tags: ['On-Calls'],
      summary: 'List all of the on-calls',
      description:
        'List the on-call entries during a given time range.\n\nAn on-call represents a contiguous unit of time for which a User will be on call for a given Escalation Policy and Escalation Rules.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#on-calls)\n\nScoped OAuth requires: `oncalls.read`\n\nThis API operation has operation specific rate limits. See the [Rate Limits](https://developer.pagerduty.com/docs/72d3b724589e3-rest-api-rate-limits) page for more information.\n',
      operationId: 'listOnCalls',
    },
  })
