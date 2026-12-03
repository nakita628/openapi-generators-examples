import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({ escalation_policies: Type.Array(EscalationPolicySchema) }),
                  ]),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          total: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          query: Type.Optional(Type.String()),
          'user_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
          'team_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
          'include[]': Type.Optional(
            Type.Union([
              Type.Literal('services'),
              Type.Literal('teams'),
              Type.Literal('targets'),
              Type.Literal('escalation_rule_assignment_strategies'),
            ]),
          ),
          sort_by: Type.Optional(
            Type.Union(
              [Type.Literal('name'), Type.Literal('name:asc'), Type.Literal('name:desc')],
              { default: 'name' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ escalation_policy: EscalationPolicySchema })),
              ),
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
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
          from: Type.Optional(Type.String({ format: 'email' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ escalation_policy: EscalationPolicySchema })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ escalation_policy: EscalationPolicySchema })),
              ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'include[]': Type.Optional(
            Type.Union([
              Type.Literal('services'),
              Type.Literal('teams'),
              Type.Literal('targets'),
              Type.Literal('escalation_rule_assignment_strategies'),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ escalation_policy: EscalationPolicySchema })),
              ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ escalation_policy: EscalationPolicySchema })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(AuditRecordResponseSchemaSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          since: Type.Optional(Type.String({ format: 'date-time' })),
          until: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
