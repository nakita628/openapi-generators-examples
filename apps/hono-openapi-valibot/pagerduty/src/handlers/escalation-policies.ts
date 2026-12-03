import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AuditRecordResponseSchemaSchema,
  EscalationPolicySchema,
  PaginationSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  PaymentRequiredResponse,
  UnauthorizedResponse,
} from '../components'

export const escalationPoliciesHandler = new Hono()
  .get(
    '/escalation_policies',
    describeRoute({
      tags: ['Escalation Policies'],
      operationId: 'listEscalationPolicies',
      description:
        'List all of the existing escalation policies.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.read`\n',
      summary: 'List escalation policies',
      responses: {
        '200': {
          description: 'A paginated array of escalation policy objects.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  PaginationSchema,
                  v.object({ escalation_policies: v.array(EscalationPolicySchema) }),
                ]),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    escalation_policies: [
                      {
                        id: 'PANZZEQ',
                        type: 'escalation_policy',
                        summary: 'Engineering Escalation Policy',
                        on_call_handoff_notifications: 'if_has_services',
                        self: 'https://api.pagerduty.com/escalation_policies/PANZZEQ',
                        html_url: 'https://subdomain.pagerduty.com/escalation_policies/PANZZEQ',
                        name: 'Engineering Escalation Policy',
                        escalation_rules: [
                          {
                            id: 'PANZZEQ',
                            escalation_delay_in_minutes: 30,
                            targets: [
                              {
                                id: 'PEYSGVF',
                                summary: 'PagerDuty Admin',
                                type: 'user_reference',
                                self: 'https://api.pagerduty.com/users/PEYSGVF',
                                html_url: 'https://subdomain.pagerduty.com/users/PEYSGVF',
                              },
                              {
                                id: 'PI7DH85',
                                summary: 'Daily Engineering Rotation',
                                type: 'schedule_reference',
                                self: 'https://api.pagerduty.com/schedules/PI7DH85',
                                html_url: 'https://subdomain.pagerduty.com/schedules/PI7DH85',
                              },
                            ],
                          },
                        ],
                        services: [
                          {
                            id: 'PIJ90N7',
                            type: 'service_reference',
                            summary: 'My Mail Service',
                            self: 'https://api.pagerduty.com/services/PIJ90N7',
                            html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                          },
                        ],
                        num_loops: 0,
                        teams: [
                          {
                            id: 'PQ9K7I8',
                            type: 'team_reference',
                            summary: 'Engineering',
                            self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                            html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                          },
                        ],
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
        query: v.optional(v.string()),
        'user_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'team_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'include[]': v.optional(
          v.picklist(['services', 'teams', 'targets', 'escalation_rule_assignment_strategies']),
        ),
        sort_by: v.optional(v.picklist(['name', 'name:asc', 'name:desc']), 'name'),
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
  .post(
    '/escalation_policies',
    describeRoute({
      tags: ['Escalation Policies'],
      operationId: 'createEscalationPolicy',
      description:
        'Creates a new escalation policy. At least one escalation rule must be provided.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.write`\n',
      summary: 'Create an escalation policy',
      responses: {
        '201': {
          description: 'The escalation policy that was created.',
          content: {
            'application/json': {
              schema: resolver(v.object({ escalation_policy: EscalationPolicySchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    escalation_policy: {
                      id: 'PT20YPA',
                      type: 'escalation_policy',
                      summary: 'Engineering Escalation Policy',
                      on_call_handoff_notifications: 'if_has_services',
                      self: 'https://api.pagerduty.com/escalation_policies/PT20YPA',
                      html_url: 'https://subdomain.pagerduty.com/escalation_policies/PT20YPA',
                      name: 'Engineering Escalation Policy',
                      escalation_rules: [
                        {
                          id: 'PT20YPA',
                          escalation_delay_in_minutes: 22,
                          targets: [
                            {
                              id: 'PXPGF42',
                              summary: 'Earline Greenholt',
                              type: 'user_reference',
                              self: 'https://api.pagerduty.com/users/PXPGF42',
                              html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                            },
                            {
                              id: 'PI7DH85',
                              summary: 'Daily Engineering Rotation',
                              type: 'schedule_reference',
                              self: 'https://api.pagerduty.com/schedules/PI7DH85',
                              html_url: 'https://subdomain.pagerduty.com/schedules/PI7DH85',
                            },
                          ],
                        },
                      ],
                      services: [
                        {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Mail Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                      ],
                      num_loops: 2,
                      teams: [
                        {
                          id: 'PQ9K7I8',
                          type: 'team_reference',
                          summary: 'Engineering',
                          self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                          html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
        from: v.optional(v.pipe(v.string(), v.email())),
      }),
    ),
    validator('json', v.object({ escalation_policy: EscalationPolicySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/escalation_policies/:id',
    describeRoute({
      tags: ['Escalation Policies'],
      operationId: 'getEscalationPolicy',
      description:
        'Get information about an existing escalation policy and its rules.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.read`\n',
      summary: 'Get an escalation policy',
      responses: {
        '200': {
          description: 'The escalation policy object.',
          content: {
            'application/json': {
              schema: resolver(v.object({ escalation_policy: EscalationPolicySchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    escalation_policy: {
                      id: 'PT20YPA',
                      type: 'escalation_policy',
                      summary: 'Another Escalation Policy',
                      on_call_handoff_notifications: 'if_has_services',
                      self: 'https://api.pagerduty.com/escalation_policies/PT20YPA',
                      html_url: 'https://subdomain.pagerduty.com/escalation_policies/PT20YPA',
                      name: 'Another Escalation Policy',
                      escalation_rules: [
                        {
                          id: 'PGHDV41',
                          escalation_delay_in_minutes: 30,
                          targets: [
                            {
                              id: 'PAM4FGS',
                              summary: 'Kyler Kuhn',
                              type: 'user_reference',
                              self: 'https://api.pagerduty.com/users/PAM4FGS',
                              html_url: 'https://subdomain.pagerduty.com/users/PAM4FGS',
                            },
                            {
                              id: 'PI7DH85',
                              summary: 'Daily Engineering Rotation',
                              type: 'schedule_reference',
                              self: 'https://api.pagerduty.com/schedules/PI7DH85',
                              html_url: 'https://subdomain.pagerduty.com/schedules/PI7DH85',
                            },
                          ],
                        },
                      ],
                      services: [
                        {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Mail Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                      ],
                      num_loops: 2,
                      teams: [
                        {
                          id: 'PQ9K7I8',
                          type: 'team_reference',
                          summary: 'Engineering',
                          self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                          html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                        },
                      ],
                      description: 'This is yet another escalation policy',
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          'include[]': v.picklist([
            'services',
            'teams',
            'targets',
            'escalation_rule_assignment_strategies',
          ]),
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
  .put(
    '/escalation_policies/:id',
    describeRoute({
      tags: ['Escalation Policies'],
      operationId: 'updateEscalationPolicy',
      description:
        'Updates an existing escalation policy and rules.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.write`\n',
      summary: 'Update an escalation policy',
      responses: {
        '200': {
          description: 'The escalation policy that was updated.',
          content: {
            'application/json': {
              schema: resolver(v.object({ escalation_policy: EscalationPolicySchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    escalation_policy: {
                      id: 'PT20YPA',
                      type: 'escalation_policy',
                      summary: 'Another Escalation Policy',
                      on_call_handoff_notifications: 'if_has_services',
                      self: 'https://api.pagerduty.com/escalation_policies/PT20YPA',
                      html_url: 'https://subdomain.pagerduty.com/escalation_policies/PT20YPA',
                      name: 'Another Escalation Policy',
                      escalation_rules: [
                        {
                          id: 'PGHDV41',
                          escalation_delay_in_minutes: 30,
                          targets: [
                            {
                              id: 'PAM4FGS',
                              summary: 'Kyler Kuhn',
                              type: 'user_reference',
                              self: 'https://api.pagerduty.com/users/PAM4FGS',
                              html_url: 'https://subdomain.pagerduty.com/users/PAM4FGS',
                            },
                            {
                              id: 'PI7DH85',
                              summary: 'Daily Engineering Rotation',
                              type: 'schedule_reference',
                              self: 'https://api.pagerduty.com/schedules/PI7DH85',
                              html_url: 'https://subdomain.pagerduty.com/schedules/PI7DH85',
                            },
                          ],
                        },
                      ],
                      services: [
                        {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Mail Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                      ],
                      num_loops: 2,
                      teams: [
                        {
                          id: 'PQ9K7I8',
                          type: 'team_reference',
                          summary: 'Engineering',
                          self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                          html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                        },
                      ],
                      description: 'This is yet another escalation policy',
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', v.object({ escalation_policy: EscalationPolicySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/escalation_policies/:id',
    describeRoute({
      tags: ['Escalation Policies'],
      operationId: 'deleteEscalationPolicy',
      description:
        'Deletes an existing escalation policy and rules. The escalation policy must not be in use by any services.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.write`\n',
      summary: 'Delete an escalation policy',
      responses: {
        '204': { description: 'The escalation policy was deleted successfully.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/escalation_policies/:id/audit/records',
    describeRoute({
      tags: ['Escalation Policies'],
      operationId: 'listEscalationPolicyAuditRecords',
      summary: 'List audit records for an escalation policy',
      description:
        'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      responses: {
        '200': {
          description: 'Records matching the query criteria.',
          content: {
            'application/json': {
              schema: resolver(AuditRecordResponseSchemaSchema),
              examples: {
                response: { $ref: '#/components/examples/AuditRecordEscalationPolicyResponse' },
              },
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
    validator('param', v.object({ id: v.string() })),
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
