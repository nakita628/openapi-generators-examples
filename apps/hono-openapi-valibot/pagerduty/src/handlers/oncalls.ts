import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PaginationSchema,
  OncallSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const oncallsHandler = new Hono().get(
  '/oncalls',
  describeRoute({
    tags: ['On-Calls'],
    operationId: 'listOnCalls',
    description:
      'List the on-call entries during a given time range.\n\nAn on-call represents a contiguous unit of time for which a User will be on call for a given Escalation Policy and Escalation Rules.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#on-calls)\n\nScoped OAuth requires: `oncalls.read`\n\nThis API operation has operation specific rate limits. See the [Rate Limits](https://developer.pagerduty.com/docs/72d3b724589e3-rest-api-rate-limits) page for more information.\n',
    summary: 'List all of the on-calls',
    responses: {
      '200': {
        description: 'A paginated array of on-call objects.',
        content: {
          'application/json': {
            schema: resolver(
              v.intersect([PaginationSchema, v.object({ oncalls: v.array(OncallSchema) })]),
            ),
            examples: {
              response: {
                summary: 'Response Example',
                value: {
                  oncalls: [
                    {
                      user: {
                        id: 'PT23IWX',
                        type: 'user_reference',
                        summary: 'Tim Wright',
                        self: 'https://api.pagerduty.com/users/PT23IWX',
                        html_url: 'https://subdomain.pagerduty.com/users/PT23IWX',
                      },
                      schedule: {
                        id: 'PI7DH85',
                        type: 'schedule_reference',
                        summary: 'Daily Engineering Rotation',
                        self: 'https://api.pagerduty.com/schedules/PI7DH85',
                        html_url: 'https://subdomain.pagerduty.com/schedules/PI7DH85',
                      },
                      escalation_policy: {
                        id: 'PT20YPA',
                        type: 'escalation_policy_reference',
                        summary: 'Engineering Escalation Policy',
                        self: 'https://api.pagerduty.com/escalation_policies/PT20YPA',
                        html_url: 'https://subdomain.pagerduty.com/escalation_policies/PT20YPA',
                      },
                      escalation_level: 2,
                      start: '2015-03-06T15:28:51-05:00',
                      end: '2015-03-07T15:28:51-05:00',
                    },
                  ],
                  limit: 25,
                  offset: 0,
                  more: false,
                  total: null,
                },
              },
            },
          },
        },
      },
      '400': ArgumentErrorResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '429': TooManyRequestsResponse,
    },
  }),
  validator(
    'query',
    v.object({
      time_zone: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      'include[]': v.optional(v.picklist(['escalation_policies', 'users', 'schedules'])),
      'user_ids[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      'escalation_policy_ids[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      'schedule_ids[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      since: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      until: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      earliest: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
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
