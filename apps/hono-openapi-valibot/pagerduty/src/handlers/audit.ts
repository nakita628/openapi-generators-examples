import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cursor: v.string(),
        since: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        until: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        'root_resource_types[]': v.pipe(
          v.picklist([
            'users',
            'teams',
            'schedules',
            'escalation_policies',
            'services',
            'ip_allow_lists',
          ]),
          v.metadata({ examples: ['users'] }),
        ),
        actor_type: v.pipe(
          v.picklist(['user_reference', 'api_key_reference', 'app_reference']),
          v.metadata({ examples: ['user_reference'] }),
        ),
        actor_id: v.pipe(v.string(), v.metadata({ examples: ['P123456'] })),
        method_type: v.pipe(
          v.picklist(['browser', 'oauth', 'api_token', 'identity_provider', 'other']),
          v.description(
            'Describes the method used to perform the action:\n\n`browser` -- authenticated user session. Session value is not returned in the `truncated_token` field.\n\n`oauth` -- access token obtained via the OAuth flow. Truncated token value is returned in the `truncated_token` field.\n\n`api_token` -- Pagerduty API token. Truncated token value is returned in the `truncated_token` field.\n\n`identity_provider` -- action performed by an Identity provider on behalf of a user. No value is returned in the `truncated_token` field.\n\n`other` -- Method that does not fall in the predefined categories. Truncated token value MAY be returned in the `truncated_token` field.\n',
          ),
        ),
        method_truncated_token: v.pipe(v.string(), v.metadata({ examples: ['3xyz'] })),
        'actions[]': v.pipe(
          v.picklist(['create', 'update', 'delete']),
          v.description('The action executed on the aggregate\n'),
        ),
      }),
    ),
  ),
  validator(
    'header',
    v.object({
      accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
      'content-type': v.optional(v.literal('application/json'), 'application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
