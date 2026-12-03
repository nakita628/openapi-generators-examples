import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AuditRecordResponseSchemaSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  PaymentRequiredResponse,
  UnauthorizedResponse,
} from '../components'

export const auditHandler = new Hono().get(
  '/audit/records',
  describeRoute({
    summary: 'List audit records',
    tags: ['Audit'],
    operationId: 'listAuditRecords',
    description:
      'List audit trail records matching provided query params or default criteria.\n\nThe returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nOnly admins, account owners, or global API tokens on PagerDuty account [pricing plans](https://www.pagerduty.com/pricing) with the "Audit Trail" feature can access this endpoint.\n\nFor other role based access to audit records by resource ID, see the resource\'s API documentation.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
    responses: {
      '200': {
        description: 'Records matching the query criteria.',
        content: {
          'application/json': {
            schema: resolver(AuditRecordResponseSchemaSchema),
            examples: { response: { $ref: '#/components/examples/AuditRecordResponse' } },
          },
        },
      },
      '400': ArgumentErrorResponse,
      '401': UnauthorizedResponse,
      '402': PaymentRequiredResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '429': TooManyRequestsResponse,
      '500': InternalServerErrorResponse,
    },
  }),
  validator(
    'query',
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      until: z.iso.datetime({ offset: true }).exactOptional(),
      'root_resource_types[]': z
        .enum(['users', 'teams', 'schedules', 'escalation_policies', 'services', 'ip_allow_lists'])
        .meta({ examples: ['users'] })
        .exactOptional(),
      actor_type: z
        .enum(['user_reference', 'api_key_reference', 'app_reference'])
        .meta({ examples: ['user_reference'] })
        .exactOptional(),
      actor_id: z
        .string()
        .meta({ examples: ['P123456'] })
        .exactOptional(),
      method_type: z
        .enum(['browser', 'oauth', 'api_token', 'identity_provider', 'other'])
        .meta({
          description:
            'Describes the method used to perform the action:\n\n`browser` -- authenticated user session. Session value is not returned in the `truncated_token` field.\n\n`oauth` -- access token obtained via the OAuth flow. Truncated token value is returned in the `truncated_token` field.\n\n`api_token` -- Pagerduty API token. Truncated token value is returned in the `truncated_token` field.\n\n`identity_provider` -- action performed by an Identity provider on behalf of a user. No value is returned in the `truncated_token` field.\n\n`other` -- Method that does not fall in the predefined categories. Truncated token value MAY be returned in the `truncated_token` field.\n',
        })
        .exactOptional(),
      method_truncated_token: z
        .string()
        .meta({ examples: ['3xyz'] })
        .exactOptional(),
      'actions[]': z
        .enum(['create', 'update', 'delete'])
        .meta({ description: 'The action executed on the aggregate\n' })
        .exactOptional(),
    }),
  ),
  validator(
    'header',
    z.object({
      accept: z.string().default('application/vnd.pagerduty+json;version=2'),
      'content-type': z.literal('application/json').default('application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
