import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuditRecordResponseSchemaSchema,
  ServiceEventRuleSchema,
  ChangeEventSchema,
  ServiceSchema,
  ServiceCustomFieldsFieldReadModelSchema,
  ServiceCustomFieldsFieldCreateModelSchema,
  ServiceCustomFieldsFieldUpdateModelSchema,
  ServiceCustomFieldsFieldOptionReadModelSchema,
  ServiceCustomFieldsFieldOptionUpdateModelSchema,
  ServiceCustomFieldsFieldValueReadModelSchema,
  ServiceCustomFieldsFieldValueUpdateModelSchema,
  IntegrationSchema,
  PaginationSchema,
  FeatureEnablementSchema,
  ArgumentErrorResponse,
  ConflictResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotAllowedResponse,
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

export const servicesHandler = new Hono()
  .get(
    '/services',
    describeRoute({
      tags: ['Services'],
      operationId: 'listServices',
      description:
        'List existing Services.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.read`\n',
      summary: 'List services',
      responses: {
        '200': {
          description: 'A paginated array of services.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({ services: Type.Array(ServiceSchema) }),
                  ]),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    services: [
                      {
                        id: 'PIJ90N7',
                        summary: 'My Application Service',
                        type: 'service',
                        self: 'https://api.pagerduty.com/services/PIJ90N7',
                        html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        name: 'My Application Service',
                        auto_resolve_timeout: 14400,
                        acknowledgement_timeout: 600,
                        created_at: '2015-11-06T11:12:51-05:00',
                        status: 'active',
                        alert_creation: 'create_alerts_and_incidents',
                        alert_grouping_parameters: { type: 'intelligent' },
                        integrations: [
                          {
                            id: 'PQ12345',
                            type: 'generic_email_inbound_integration_reference',
                            summary: 'Email Integration',
                            self: 'https://api.pagerduty.com/services/PIJ90N7/integrations/PQ12345',
                            html_url:
                              'https://subdomain.pagerduty.com/services/PIJ90N7/integrations/PQ12345',
                          },
                        ],
                        escalation_policy: {
                          id: 'PT20YPA',
                          type: 'escalation_policy_reference',
                          summary: 'Another Escalation Policy',
                          self: 'https://api.pagerduty.com/escalation_policies/PT20YPA',
                          html_url: 'https://subdomain.pagerduty.com/escalation_policies/PT20YPA',
                        },
                        teams: [
                          {
                            id: 'PQ9K7I8',
                            type: 'team_reference',
                            summary: 'Engineering',
                            self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                            html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                          },
                        ],
                        incident_urgency_rule: {
                          type: 'use_support_hours',
                          during_support_hours: { type: 'constant', urgency: 'high' },
                          outside_support_hours: { type: 'constant', urgency: 'low' },
                        },
                        support_hours: {
                          type: 'fixed_time_per_day',
                          time_zone: 'America/Lima',
                          start_time: '09:00:00',
                          end_time: '17:00:00',
                          days_of_week: [1, 2, 3, 4, 5],
                        },
                        scheduled_actions: [
                          {
                            type: 'urgency_change',
                            at: { type: 'named_time', name: 'support_hours_start' },
                            to_urgency: 'high',
                          },
                        ],
                        auto_pause_notifications_parameters: { enabled: true, timeout: 300 },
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
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String()),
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
          'team_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
          time_zone: Type.Optional(Type.String()),
          sort_by: Type.Optional(
            Type.Union(
              [Type.Literal('name'), Type.Literal('name:asc'), Type.Literal('name:desc')],
              { default: 'name' },
            ),
          ),
          'include[]': Type.Optional(
            Type.Union([
              Type.Literal('escalation_policies'),
              Type.Literal('teams'),
              Type.Literal('integrations'),
              Type.Literal('auto_pause_notifications_parameters'),
            ]),
          ),
          name: Type.Optional(Type.String()),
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
    '/services',
    describeRoute({
      tags: ['Services'],
      operationId: 'createService',
      description:
        'Create a new service.\n\nIf `status` is included in the request, it must have a value of `active` when creating a new service. If a different status is required, make a second request to update the service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nThere is a limit of 25,000 services per account. If the limit is reached, the API will respond with an error. There is also a limit of 100,000 open Incidents per Service. If the limit is reached and `auto_resolve_timeout` is disabled (set to 0 or null), the `auto_resolve_timeout` property will automatically be set to  84600 (1 day).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n',
      summary: 'Create a service',
      responses: {
        '201': {
          description: 'The service that was created',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ service: ServiceSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    service: {
                      id: 'PIJ90N7',
                      summary: 'My Application Service',
                      type: 'service',
                      self: 'https://api.pagerduty.com/services/PIJ90N7',
                      html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                      name: 'My Application Service',
                      auto_resolve_timeout: 14400,
                      acknowledgement_timeout: 600,
                      created_at: '2015-11-06T11:12:51-05:00',
                      status: 'active',
                      alert_creation: 'create_alerts_and_incidents',
                      integrations: [
                        {
                          id: 'PQ12345',
                          type: 'generic_email_inbound_integration_reference',
                          summary: 'Email Integration',
                          self: 'https://api.pagerduty.com/services/PIJ90N7/integrations/PQ12345',
                          html_url:
                            'https://subdomain.pagerduty.com/services/PIJ90N7/integrations/PQ12345',
                        },
                      ],
                      escalation_policy: {
                        id: 'PT20YPA',
                        type: 'escalation_policy_reference',
                        summary: 'Another Escalation Policy',
                        self: 'https://api.pagerduty.com/escalation_policies/PT20YPA',
                        html_url: 'https://subdomain.pagerduty.com/escalation_policies/PT20YPA',
                      },
                      teams: [
                        {
                          id: 'PQ9K7I8',
                          type: 'team_reference',
                          summary: 'Engineering',
                          self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                          html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                        },
                      ],
                      incident_urgency_rule: {
                        type: 'use_support_hours',
                        during_support_hours: { type: 'constant', urgency: 'high' },
                        outside_support_hours: { type: 'constant', urgency: 'low' },
                      },
                      support_hours: {
                        type: 'fixed_time_per_day',
                        time_zone: 'America/Lima',
                        start_time: '09:00:00',
                        end_time: '17:00:00',
                        days_of_week: [1, 2, 3, 4, 5],
                      },
                      scheduled_actions: [
                        {
                          type: 'urgency_change',
                          at: { type: 'named_time', name: 'support_hours_start' },
                          to_urgency: 'high',
                        },
                      ],
                      auto_pause_notifications_parameters: { enabled: true, timeout: 300 },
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
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ service: ServiceSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:id',
    describeRoute({
      tags: ['Services'],
      operationId: 'getService',
      description:
        'Get details about an existing service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.read`\n',
      summary: 'Get a service',
      responses: {
        '200': {
          description: 'The service requested.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ service: ServiceSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    service: {
                      id: 'PIJ90N7',
                      type: 'service',
                      summary: 'My Application Service',
                      self: 'https://api.pagerduty.com/services/PIJ90N7',
                      html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                      name: 'My Application Service',
                      auto_resolve_timeout: 14400,
                      acknowledgement_timeout: 600,
                      created_at: '2015-11-06T11:12:51-05:00',
                      status: 'active',
                      alert_creation: 'create_alerts_and_incidents',
                      integrations: [
                        {
                          id: 'PQ12345',
                          type: 'generic_email_inbound_integration_reference',
                          summary: 'Email Integration',
                          self: 'https://api.pagerduty.com/services/PIJ90N7/integrations/PQ12345',
                          html_url:
                            'https://subdomain.pagerduty.com/services/PIJ90N7/integrations/PQ12345',
                        },
                      ],
                      escalation_policy: {
                        id: 'PT20YPA',
                        type: 'escalation_policy_reference',
                        summary: 'Another Escalation Policy',
                        self: 'https://api.pagerduty.com/escalation_policies/PT20YPA',
                        html_url: 'https://subdomain.pagerduty.com/escalation_policies/PT20YPA',
                      },
                      teams: [
                        {
                          id: 'PQ9K7I8',
                          type: 'team_reference',
                          summary: 'Engineering',
                          self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                          html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                        },
                      ],
                      incident_urgency_rule: {
                        type: 'use_support_hours',
                        during_support_hours: { type: 'constant', urgency: 'high' },
                        outside_support_hours: { type: 'constant', urgency: 'low' },
                      },
                      support_hours: {
                        type: 'fixed_time_per_day',
                        time_zone: 'America/Lima',
                        start_time: '09:00:00',
                        end_time: '17:00:00',
                        days_of_week: [1, 2, 3, 4, 5],
                      },
                      scheduled_actions: [
                        {
                          type: 'urgency_change',
                          at: { type: 'named_time', name: 'support_hours_start' },
                          to_urgency: 'high',
                        },
                      ],
                      auto_pause_notifications_parameters: { enabled: true, timeout: 300 },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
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
              Type.Literal('escalation_policies'),
              Type.Literal('teams'),
              Type.Literal('auto_pause_notifications_parameters'),
              Type.Literal('integrations'),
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
    '/services/:id',
    describeRoute({
      tags: ['Services'],
      description:
        'Update an existing service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nThere is a limit of 100,000 open Incidents per Service. If the limit is reached and you disable `auto_resolve_timeout` (set to 0 or null), the API will respond with an error.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n',
      summary: 'Update a service',
      operationId: 'updateService',
      responses: {
        '200': {
          description: 'The service that was updated.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ service: ServiceSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    service: {
                      id: 'PIJ90N7',
                      type: 'service',
                      summary: 'My Application Service',
                      self: 'https://api.pagerduty.com/services/PIJ90N7',
                      html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                      name: 'My Application Service',
                      auto_resolve_timeout: 14400,
                      acknowledgement_timeout: 600,
                      created_at: '2015-11-06T11:12:51-05:00',
                      status: 'active',
                      alert_creation: 'create_alerts_and_incidents',
                      alert_grouping_parameters: { type: 'time', config: { timeout: 2 } },
                      integrations: [
                        {
                          id: 'PQ12345',
                          type: 'generic_email_inbound_integration_reference',
                          summary: 'Email Integration',
                          self: 'https://api.pagerduty.com/services/PIJ90N7/integrations/PQ12345',
                          html_url:
                            'https://subdomain.pagerduty.com/services/PIJ90N7/integrations/PQ12345',
                        },
                      ],
                      escalation_policy: {
                        id: 'PT20YPA',
                        type: 'escalation_policy_reference',
                        summary: 'Another Escalation Policy',
                        self: 'https://api.pagerduty.com/escalation_policies/PT20YPA',
                        html_url: 'https://subdomain.pagerduty.com/escalation_policies/PT20YPA',
                      },
                      teams: [
                        {
                          id: 'PQ9K7I8',
                          type: 'team_reference',
                          summary: 'Engineering',
                          self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                          html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                        },
                      ],
                      incident_urgency_rule: {
                        type: 'use_support_hours',
                        during_support_hours: { type: 'constant', urgency: 'high' },
                        outside_support_hours: { type: 'constant', urgency: 'low' },
                      },
                      support_hours: {
                        type: 'fixed_time_per_day',
                        time_zone: 'America/Lima',
                        start_time: '09:00:00',
                        end_time: '17:00:00',
                        days_of_week: [1, 2, 3, 4, 5],
                      },
                      scheduled_actions: [
                        {
                          type: 'urgency_change',
                          at: { type: 'named_time', name: 'support_hours_start' },
                          to_urgency: 'high',
                        },
                      ],
                      auto_pause_notifications_parameters: { enabled: true, timeout: 300 },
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
    validator('json', toStandardSchemaV1(Type.Object({ service: ServiceSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:id',
    describeRoute({
      tags: ['Services'],
      operationId: 'deleteService',
      description:
        "Delete an existing service.\n\nOnce the service is deleted, it will not be accessible from the web UI and new incidents won't be able to be created for this service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n",
      summary: 'Delete a service',
      responses: {
        '204': { description: 'The service was deleted successfully.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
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
    '/services/:id/audit/records',
    describeRoute({
      tags: ['Services'],
      operationId: 'listServiceAuditRecords',
      summary: 'List audit records for a service',
      description:
        'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      responses: {
        '200': {
          description: 'Records matching the query criteria.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuditRecordResponseSchemaSchema)),
              examples: { response: { $ref: '#/components/examples/AuditRecordServiceResponse' } },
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
  .get(
    '/services/:id/change_events',
    describeRoute({
      tags: ['Change Events'],
      operationId: 'listServiceChangeEvents',
      description:
        'List all of the existing Change Events for a service.\n\nScoped OAuth requires: `services.read`\n',
      summary: 'List Change Events for a service',
      responses: {
        '200': {
          description: 'The array of Change Events returned by the query.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ change_events: Type.Optional(Type.Array(ChangeEventSchema)) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    change_events: [
                      {
                        summary: 'Build Success - Increase snapshot create timeout to 30 seconds',
                        id: '01BBYA6PEVW6A852BUO6QYUE7O',
                        timestamp: '2020-07-17T08:42:58Z',
                        type: 'change_event',
                        source: 'acme-build-pipeline-tool-default-i-9999',
                        integration: { id: 'PEYSGVF', type: 'inbound_integration_reference' },
                        services: [{ id: 'PEYSGRV', type: 'service_reference' }],
                        custom_details: {
                          build_state: 'passed',
                          build_number: '2',
                          run_time: '1236s',
                        },
                        links: [
                          {
                            href: 'https://acme.pagerduty.dev/build/2',
                            text: 'View more details in Acme!',
                          },
                        ],
                      },
                      {
                        summary: 'Build Success - Increase snapshot create timeout to 15 seconds',
                        id: '01BBYA6PDIXPL8KO1HPIUL9CZN',
                        timestamp: '2020-07-17T07:42:58Z',
                        type: 'change_event',
                        source: 'acme-build-pipeline-tool-default-i-9999',
                        integration: { id: 'PEYSGVF', type: 'inbound_integration_reference' },
                        services: [{ id: 'PEYSGRV', type: 'service_reference' }],
                        custom_details: {
                          build_state: 'passed',
                          build_number: '1',
                          run_time: '1233s',
                        },
                        links: [
                          {
                            href: 'https://acme.pagerduty.dev/build/1',
                            text: 'View more details in Acme!',
                          },
                        ],
                      },
                    ],
                    limit: null,
                    offset: null,
                    total: null,
                    more: false,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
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
          since: Type.Optional(
            Type.String({ format: 'date-time', pattern: 'YYYY-MM-DDThh:mm:ssZ' }),
          ),
          until: Type.Optional(
            Type.String({ format: 'date-time', pattern: 'YYYY-MM-DDThh:mm:ssZ' }),
          ),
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
          'team_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
          'integration_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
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
    '/services/:id/integrations',
    describeRoute({
      tags: ['Services'],
      operationId: 'createServiceIntegration',
      summary: 'Create a new integration',
      description:
        'Create a new integration belonging to a Service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n',
      responses: {
        '201': {
          description: 'The integration that was created.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ integration: IntegrationSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    integration: {
                      id: 'PE1U9CH',
                      type: 'generic_email_inbound_integration',
                      summary: 'Email',
                      self: 'https://api.pagerduty.com/services/PQL78HM/integrations/PE1U9CH',
                      html_url:
                        'https://subdomain.pagerduty.com/services/PQL78HM/integrations/PE1U9CH',
                      name: 'Email',
                      service: {
                        id: 'PQL78HM',
                        type: 'service_reference',
                        summary: 'My Email-Based Integration',
                        self: 'https://api.pagerduty.com/services/PQL78HM',
                        html_url: 'https://subdomain.pagerduty.com/service-directory/PQL78HM',
                      },
                      created_at: '2015-10-14T13:33:02-07:00',
                      integration_email: 'my-email-based-integration@subdomain.pagerduty.com',
                    },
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
    validator('json', toStandardSchemaV1(Type.Object({ integration: IntegrationSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:id/integrations/:integration_id',
    describeRoute({
      tags: ['Services'],
      operationId: 'getServiceIntegration',
      summary: 'View an integration',
      description:
        'Get details about an integration belonging to a service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.read`\n',
      responses: {
        '200': {
          description: 'The integration that was requested.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ integration: IntegrationSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    integration: {
                      id: 'PE1U9CH',
                      type: 'generic_email_inbound_integration',
                      summary: 'Email',
                      self: 'https://api.pagerduty.com/services/PQL78HM/integrations/PE1U9CH',
                      html_url:
                        'https://subdomain.pagerduty.com/services/PQL78HM/integrations/PE1U9CH',
                      name: 'Email',
                      service: {
                        id: 'PQL78HM',
                        type: 'service_reference',
                        summary: 'My Email-Based Integration',
                        self: 'https://api.pagerduty.com/services/PQL78HM',
                        html_url: 'https://subdomain.pagerduty.com/service-directory/PQL78HM',
                      },
                      created_at: '2015-10-14T13:33:02-07:00',
                      vendor: {
                        id: 'P8JX75F',
                        type: 'vendor_reference',
                        summary: 'Autotask',
                        self: 'https://api.pagerduty.com/vendors/P8JX75F',
                      },
                      integration_email: 'my-email-based-integration@subdomain.pagerduty.com',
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
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), integration_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'include[]': Type.Optional(
            Type.Union([Type.Literal('services'), Type.Literal('vendors')]),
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
    '/services/:id/integrations/:integration_id',
    describeRoute({
      tags: ['Services'],
      operationId: 'updateServiceIntegration',
      summary: 'Update an existing integration',
      description:
        'Update an integration belonging to a Service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n',
      responses: {
        '200': {
          description: 'The integration that was updated.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ integration: IntegrationSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    integration: {
                      id: 'PE1U9CH',
                      type: 'generic_email_inbound_integration',
                      summary: 'Email',
                      self: 'https://api.pagerduty.com/services/PQL78HM/integrations/PE1U9CH',
                      html_url:
                        'https://subdomain.pagerduty.com/services/PQL78HM/integrations/PE1U9CH',
                      name: 'Email',
                      service: {
                        id: 'PQL78HM',
                        type: 'service_reference',
                        summary: 'My Email-Based Integration',
                        self: 'https://api.pagerduty.com/services/PQL78HM',
                        html_url: 'https://subdomain.pagerduty.com/service-directory/PQL78HM',
                      },
                      created_at: '2015-10-14T13:33:02-07:00',
                      integration_email: 'my-email-based-integration@subdomain.pagerduty.com',
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), integration_id: Type.String() })),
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
    validator('json', toStandardSchemaV1(Type.Object({ integration: IntegrationSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:id/rules',
    describeRoute({
      tags: ['Services'],
      operationId: 'listServiceEventRules',
      description:
        'List Event Rules on a Service.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.read`\n',
      summary: "List Service's Event Rules",
      responses: {
        '200': {
          description: 'A paginated array of Event Rule objects.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({
                      migrated_at: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description:
                            "The date/time the service's Event Rules were converted to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                          readOnly: true,
                        }),
                      ),
                      migrated_by: Type.Optional(
                        Type.Object(
                          {
                            id: Type.Optional(Type.String({ readOnly: true })),
                            type: Type.Optional(
                              Type.String({
                                description:
                                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                                readOnly: true,
                              }),
                            ),
                            self: Type.Optional(
                              Type.String({
                                description: 'The API show URL at which the object is accessible',
                                readOnly: true,
                              }),
                            ),
                          },
                          {
                            description:
                              "Reference to the user that converted the service's Event Rules to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                            readOnly: true,
                          },
                        ),
                      ),
                      migrated_status: Type.Optional(
                        Type.Literal('completed', {
                          description:
                            "The status indicating whether the service's Event Rules were successfully converted to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                          readOnly: true,
                        }),
                      ),
                      migrated_to: Type.Optional(
                        Type.Object(
                          {
                            id: Type.Optional(Type.String({ readOnly: true })),
                            type: Type.Optional(
                              Type.String({
                                description:
                                  'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                                readOnly: true,
                              }),
                            ),
                            self: Type.Optional(
                              Type.String({
                                description: 'The API show URL at which the object is accessible',
                                readOnly: true,
                              }),
                            ),
                          },
                          {
                            description:
                              "Reference to the Service Orchestration that the service's Event Rules were converted to. This property is only included if the `migrated_metadata` query parameter is provided.",
                            readOnly: true,
                          },
                        ),
                      ),
                      migrated_via: Type.Optional(
                        Type.Union([Type.Literal('API'), Type.Literal('UI')], {
                          description:
                            'Indicates whether the conversion was performed via the PagerDuty API or PagerDuty website. This property is only included if the `migrated_metadata` query parameter is provided.',
                          readOnly: true,
                        }),
                      ),
                    }),
                    Type.Object({
                      rules: Type.Optional(
                        Type.Array(ServiceEventRuleSchema, {
                          description: 'The paginated list of Event Rules of the Service.',
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    rules: [
                      {
                        id: '14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                        position: 0,
                        disabled: false,
                        self: 'https://api.pagerduty.com/service-directory/PI2KBWI/rules/14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                        conditions: {
                          operator: 'and',
                          subconditions: [
                            { operator: 'contains', parameters: { value: 'mysql', path: 'class' } },
                          ],
                        },
                        time_frame: {
                          active_between: { start_time: 1577880000000, end_time: 1580558400000 },
                        },
                        actions: {
                          severity: { value: 'info' },
                          extractions: [
                            {
                              target: 'dedup_key',
                              template: '{{error_level}} error on host {{host}}',
                            },
                          ],
                        },
                        variables: [
                          {
                            name: 'error_level',
                            type: 'regex',
                            parameters: { value: '.*error level is (\\w+)\\.', path: 'summary' },
                          },
                          {
                            name: 'host',
                            type: 'regex',
                            parameters: { value: '(.*)-USW2', path: 'source' },
                          },
                        ],
                      },
                    ],
                    limit: 25,
                    migrated_at: '2023-06-14T13:51:31Z',
                    migrated_by: {
                      id: 'P8B9WR8',
                      self: 'https://api.pagerduty.com/users/P8B9WR8',
                      type: 'user_reference',
                    },
                    migrated_status: 'completed',
                    migrated_to: {
                      id: 'PI2KBWI',
                      self: 'https://api.pagerduty.com/event_orchestrations/services/PI2KBWI',
                      type: 'event_orchestration_reference',
                    },
                    migrated_via: 'API',
                    offset: 0,
                    more: false,
                    total: null,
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
          'include[]': Type.Optional(Type.Literal('migrated_metadata')),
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
    '/services/:id/rules',
    describeRoute({
      tags: ['Services'],
      operationId: 'createServiceEventRule',
      description:
        'Create a new Event Rule on a Service.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.write`\n',
      summary: 'Create an Event Rule on a Service',
      responses: {
        '201': {
          description: 'The Event Rule that was created.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ rule: Type.Optional(ServiceEventRuleSchema) })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    ruleset: {
                      id: '14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                      position: 0,
                      disabled: false,
                      self: 'https://api.pagerduty.com/services/PI2KBWI/rules/14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                      conditions: {
                        operator: 'and',
                        subconditions: [
                          { operator: 'contains', parameters: { value: 'mysql', path: 'class' } },
                        ],
                      },
                      time_frame: {
                        active_between: { start_time: 1577880000000, end_time: 1580558400000 },
                      },
                      actions: {
                        annotate: { value: 'This incident was modified by an Event Rule' },
                        priority: { value: 'PCMUB6F' },
                        severity: { value: 'warning' },
                        extractions: [
                          {
                            target: 'dedup_key',
                            source: 'custom_details.error_summary',
                            regex: 'Host (.*) is experiencing errors',
                          },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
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
    validator('json', toStandardSchemaV1(Type.Object({ rule: ServiceEventRuleSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:id/rules/convert',
    describeRoute({
      tags: ['Services'],
      operationId: 'convertServiceEventRulesToEventOrchestration',
      summary: "Convert a Service's Event Rules into Event Orchestration Rules",
      description:
        "Convert this Service's Event Rules into functionally equivalent Event Orchestration Rules.\n\nSending a request to this API endpoint has several effects:\n\n1. Automatically creates Event Orchestration Rules for this Service that will behave identically as this Service's currently configured Event Rules.\n2. Makes all existing Event Rules for this Service read-only. All future updates need to be made via the newly created Event Orchestration rules.\n\nSending a request to this API endpoint will **not** change how future events will be processed. If past events for this Service have been evaluated via Event Rules then new events sent to this Service will also continue to be evaluated via the (now read-only) Event Rules. To change this Service so that new events start being evaluated via the newly created Event Orchestration Rules use the [Update the Service Orchestration active status for a Service API](https://developer.pagerduty.com/api-reference/855659be83d9e-update-the-service-orchestration-active-status-for-a-service).\n\n> ### End-of-life\n> Event Rules will end-of-life soon. We highly recommend that you use this API to [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.write`\n",
      responses: {
        '200': {
          description: 'The Event Orchestration Rules were successfully created',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    convert_status: Type.Optional(
                      Type.String({
                        description:
                          'Did PagerDuty successfully create equivalent Event Orchestration rules',
                        readOnly: true,
                      }),
                    ),
                    converted_to: Type.Optional(
                      Type.String({
                        description:
                          'the API URL at which the newly created Event Orchestration rules are accessible',
                        readOnly: true,
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    convert_status: 'completed',
                    converted_to: 'https://api.pagerduty.com/event_orchestrations/service/PC2D9ML',
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            "Could not create equivalent Event Orchestration Rules based on the Service's current Event Rules",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      error: Type.Optional(
                        Type.Object(
                          {
                            message: Type.Optional(
                              Type.String({ description: 'Error message string', readOnly: true }),
                            ),
                            errors: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    rule_id: Type.Optional(
                                      Type.String({
                                        description:
                                          "The ID of the Service Event Rule that couldn't be successfully converted.",
                                        readOnly: true,
                                      }),
                                    ),
                                    position: Type.Optional(
                                      Type.Integer({
                                        description:
                                          "The position of the Service Event Rule that couldn't be successfully converted.",
                                        readOnly: true,
                                      }),
                                    ),
                                    messages: Type.Optional(
                                      Type.Array(Type.String({ readOnly: true }), {
                                        description:
                                          "Human friendly explanations of why this Event Rule couldn't be converted into an equivalent Event Orchestration Rule.",
                                        readOnly: true,
                                      }),
                                    ),
                                  },
                                  { description: 'Convertion error Details', readOnly: true },
                                ),
                                { readOnly: true },
                              ),
                            ),
                          },
                          { readOnly: true },
                        ),
                      ),
                    },
                    { readOnly: true },
                  ),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    error: {
                      message: 'Unable to convert given Ruleset to an Event Orchestration',
                      errors: [
                        {
                          rule_id: '693cdcd1-ecfd-4064-a834-5cb28a74c060',
                          position: 0,
                          messages: [
                            'Unable to convert a rule that has a `time_frame` with both `active_between` and `scheduled_weekly` settings.',
                          ],
                        },
                        {
                          rule_id: '9f6896c0-b435-401f-b25f-62e145d9ccf4',
                          position: 5,
                          messages: [
                            'Unable to convert `actions.extractions`; Should have a most 25 extractions but this rule has 42 extractions.',
                          ],
                        },
                      ],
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
        '405': NotAllowedResponse,
        '409': ConflictResponse,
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
    '/services/:id/rules/:rule_id',
    describeRoute({
      tags: ['Services'],
      operationId: 'getServiceEventRule',
      description:
        'Get an Event Rule from a Service.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.read`\n',
      summary: 'Get an Event Rule from a Service',
      responses: {
        '200': {
          description: 'The Event Rule object.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ rule: Type.Optional(ServiceEventRuleSchema) })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    rule: {
                      id: '14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                      position: 0,
                      disabled: false,
                      self: 'https://api.pagerduty.com/services/PI2KBWI/rules/14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                      conditions: {
                        operator: 'and',
                        subconditions: [
                          { operator: 'contains', parameters: { value: 'mysql', path: 'class' } },
                        ],
                      },
                      time_frame: {
                        active_between: { start_time: 1577880000000, end_time: 1580558400000 },
                      },
                      actions: {
                        annotate: { value: 'This incident was modified by an Event Rule' },
                        priority: { value: 'PCMUB6F' },
                        severity: { value: 'warning' },
                        extractions: [
                          {
                            target: 'dedup_key',
                            source: 'custom_details.error_summary',
                            regex: 'Host (.*) is experiencing errors',
                          },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), rule_id: Type.String() })),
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
    '/services/:id/rules/:rule_id',
    describeRoute({
      tags: ['Services'],
      operationId: 'updateServiceEventRule',
      summary: 'Update an Event Rule on a Service',
      description:
        'Update an Event Rule on a Service. Note that the endpoint supports partial updates, so any number of the writable fields can be provided.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.write`\n',
      responses: {
        '200': {
          description: 'The Event Rule that was updated.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ rule: Type.Optional(ServiceEventRuleSchema) })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    rule: {
                      id: '14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                      position: 0,
                      disabled: false,
                      self: 'https://api.pagerduty.com/services/PI2KBWI/rules/14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                      conditions: {
                        operator: 'and',
                        subconditions: [
                          { operator: 'contains', parameters: { value: 'mysql', path: 'class' } },
                        ],
                      },
                      time_frame: {
                        active_between: { start_time: 1577880000000, end_time: 1580558400000 },
                      },
                      actions: {
                        annotate: { value: 'This incident was modified by an Event Rule' },
                        priority: { value: 'PCMUB6F' },
                        severity: { value: 'warning' },
                        extractions: [
                          {
                            target: 'dedup_key',
                            source: 'custom_details.error_summary',
                            regex: 'Host (.*) is experiencing errors',
                          },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '409': ConflictResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), rule_id: Type.String() })),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          rule: Type.Optional(ServiceEventRuleSchema),
          rule_id: Type.String({
            description: 'The id of the Event Rule to update on the Service.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:id/rules/:rule_id',
    describeRoute({
      tags: ['Services'],
      operationId: 'deleteServiceEventRule',
      description:
        'Delete an Event Rule from a Service.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.write`\n',
      summary: 'Delete an Event Rule from a Service',
      responses: {
        '204': { description: 'The Event Rule was deleted successfully.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '409': ConflictResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), rule_id: Type.String() })),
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
  .get(
    '/services/custom_fields',
    describeRoute({
      tags: ['Service Custom Fields'],
      operationId: 'listServiceCustomFields',
      description:
        'List Custom Fields available for Services.\n\nScoped OAuth requires: `custom_fields.read`\n',
      summary: 'List Fields',
      responses: {
        '200': {
          description: 'A list of fields.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    fields: Type.Optional(Type.Array(ServiceCustomFieldsFieldReadModelSchema)),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example (Default)',
                  value: {
                    fields: [
                      {
                        created_at: '2023-01-01T00:00:00Z',
                        data_type: 'string',
                        description: 'The environment that the service operates in',
                        display_name: 'Environment',
                        enabled: true,
                        field_type: 'single_value_fixed',
                        id: 'ABCDEF1',
                        name: 'environment',
                        self: 'https://api.pagerduty.com/services/custom_fields/ABCDEF1',
                        summary: 'Environment',
                        type: 'custom_fields_field',
                        updated_at: '2023-01-01T00:00:00Z',
                      },
                      {
                        created_at: '2023-01-01T00:00:00Z',
                        data_type: 'string',
                        description: 'The regions where this service is deployed',
                        display_name: 'Supported Regions',
                        enabled: true,
                        field_type: 'multi_value_fixed',
                        id: 'ABCDEF2',
                        name: 'supported_regions',
                        self: 'https://api.pagerduty.com/services/custom_fields/ABCDEF2',
                        summary: 'Supported Regions',
                        type: 'custom_fields_field',
                        updated_at: '2023-01-01T00:00:00Z',
                      },
                      {
                        created_at: '2023-01-01T00:00:00Z',
                        data_type: 'string',
                        description: 'The team that owns this service',
                        display_name: 'Team Owner',
                        enabled: true,
                        field_type: 'single_value',
                        id: 'ABCDEF3',
                        name: 'team_owner',
                        self: 'https://api.pagerduty.com/services/custom_fields/ABCDEF3',
                        summary: 'Team Owner',
                        type: 'custom_fields_field',
                        updated_at: '2023-01-01T00:00:00Z',
                      },
                    ],
                  },
                },
                response_with_options: {
                  summary: 'Response Example (With field_options included)',
                  value: {
                    fields: [
                      {
                        created_at: '2023-01-01T00:00:00Z',
                        data_type: 'string',
                        description: 'The environment that the service operates in',
                        display_name: 'Environment',
                        enabled: true,
                        field_options: [
                          {
                            created_at: '2023-01-01T00:00:00Z',
                            data: { data_type: 'string', value: 'production' },
                            id: 'OPT1',
                            type: 'field_option',
                            updated_at: '2023-01-01T00:00:00Z',
                          },
                          {
                            created_at: '2023-01-01T00:00:00Z',
                            data: { data_type: 'string', value: 'staging' },
                            id: 'OPT2',
                            type: 'field_option',
                            updated_at: '2023-01-01T00:00:00Z',
                          },
                          {
                            created_at: '2023-01-01T00:00:00Z',
                            data: { data_type: 'string', value: 'development' },
                            id: 'OPT3',
                            type: 'field_option',
                            updated_at: '2023-01-01T00:00:00Z',
                          },
                        ],
                        field_type: 'single_value_fixed',
                        id: 'ABCDEF1',
                        name: 'environment',
                        self: 'https://api.pagerduty.com/services/custom_fields/ABCDEF1',
                        summary: 'Environment',
                        type: 'custom_fields_field',
                        updated_at: '2023-01-01T00:00:00Z',
                      },
                      {
                        created_at: '2023-01-01T00:00:00Z',
                        data_type: 'string',
                        description: 'The regions where this service is deployed',
                        display_name: 'Supported Regions',
                        enabled: true,
                        field_options: [
                          {
                            created_at: '2023-01-01T00:00:00Z',
                            data: { data_type: 'string', value: 'us-east-1' },
                            id: 'OPT4',
                            type: 'field_option',
                            updated_at: '2023-01-01T00:00:00Z',
                          },
                          {
                            created_at: '2023-01-01T00:00:00Z',
                            data: { data_type: 'string', value: 'us-west-1' },
                            id: 'OPT5',
                            type: 'field_option',
                            updated_at: '2023-01-01T00:00:00Z',
                          },
                          {
                            created_at: '2023-01-01T00:00:00Z',
                            data: { data_type: 'string', value: 'eu-west-1' },
                            id: 'OPT6',
                            type: 'field_option',
                            updated_at: '2023-01-01T00:00:00Z',
                          },
                          {
                            created_at: '2023-01-01T00:00:00Z',
                            data: { data_type: 'string', value: 'ap-southeast-1' },
                            id: 'OPT7',
                            type: 'field_option',
                            updated_at: '2023-01-01T00:00:00Z',
                          },
                        ],
                        field_type: 'multi_value_fixed',
                        id: 'ABCDEF2',
                        name: 'supported_regions',
                        self: 'https://api.pagerduty.com/services/custom_fields/ABCDEF2',
                        summary: 'Supported Regions',
                        type: 'custom_fields_field',
                        updated_at: '2023-01-01T00:00:00Z',
                      },
                      {
                        created_at: '2023-01-01T00:00:00Z',
                        data_type: 'string',
                        description: 'The team that owns this service',
                        display_name: 'Team Owner',
                        enabled: true,
                        field_type: 'single_value',
                        id: 'ABCDEF3',
                        name: 'team_owner',
                        self: 'https://api.pagerduty.com/services/custom_fields/ABCDEF3',
                        summary: 'Team Owner',
                        type: 'custom_fields_field',
                        updated_at: '2023-01-01T00:00:00Z',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'include[]': Type.Optional(Type.Literal('field_options')) }),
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
    '/services/custom_fields',
    describeRoute({
      tags: ['Service Custom Fields'],
      operationId: 'createServiceCustomField',
      description:
        'Creates a new Custom Field for Services, along with the Field Options if provided.\n\nScoped OAuth requires: `custom_fields.write`\n',
      summary: 'Create a Field',
      responses: {
        '201': {
          description: 'The field object created, along with the Field Options if provided.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ field: ServiceCustomFieldsFieldReadModelSchema })),
              ),
              examples: {
                response1: {
                  summary: 'Example: With field_options and single-value',
                  value: {
                    field: {
                      created_at: '2023-01-01T00:00:00Z',
                      data_type: 'string',
                      description: 'The environment that the service operates in',
                      display_name: 'Environment',
                      enabled: true,
                      field_options: [
                        {
                          created_at: '2023-01-01T00:00:00Z',
                          data: { data_type: 'string', value: 'production' },
                          id: 'OPT1',
                          type: 'field_option',
                          updated_at: '2023-01-01T00:00:00Z',
                        },
                        {
                          created_at: '2023-01-01T00:00:00Z',
                          data: { data_type: 'string', value: 'staging' },
                          id: 'OPT2',
                          type: 'field_option',
                          updated_at: '2023-01-01T00:00:00Z',
                        },
                        {
                          created_at: '2023-01-01T00:00:00Z',
                          data: { data_type: 'string', value: 'development' },
                          id: 'OPT3',
                          type: 'field_option',
                          updated_at: '2023-01-01T00:00:00Z',
                        },
                      ],
                      field_type: 'single_value_fixed',
                      id: 'ABCDEF1',
                      name: 'environment',
                      self: 'https://api.pagerduty.com/services/custom_fields/ABCDEF1',
                      summary: 'Environment',
                      type: 'custom_fields_field',
                      updated_at: '2023-01-01T00:00:00Z',
                    },
                  },
                },
                response2: {
                  summary: 'Example: With field_options and multi-value',
                  value: {
                    field: {
                      created_at: '2023-01-01T00:00:00Z',
                      data_type: 'string',
                      description: 'The regions where this service is deployed',
                      display_name: 'Supported Regions',
                      enabled: true,
                      field_options: [
                        {
                          created_at: '2023-01-01T00:00:00Z',
                          data: { data_type: 'string', value: 'us-east-1' },
                          id: 'OPT4',
                          type: 'field_option',
                          updated_at: '2023-01-01T00:00:00Z',
                        },
                        {
                          created_at: '2023-01-01T00:00:00Z',
                          data: { data_type: 'string', value: 'us-west-1' },
                          id: 'OPT5',
                          type: 'field_option',
                          updated_at: '2023-01-01T00:00:00Z',
                        },
                        {
                          created_at: '2023-01-01T00:00:00Z',
                          data: { data_type: 'string', value: 'eu-west-1' },
                          id: 'OPT6',
                          type: 'field_option',
                          updated_at: '2023-01-01T00:00:00Z',
                        },
                        {
                          created_at: '2023-01-01T00:00:00Z',
                          data: { data_type: 'string', value: 'ap-southeast-1' },
                          id: 'OPT7',
                          type: 'field_option',
                          updated_at: '2023-01-01T00:00:00Z',
                        },
                      ],
                      field_type: 'multi_value_fixed',
                      id: 'ABCDEF2',
                      name: 'supported_regions',
                      self: 'https://api.pagerduty.com/services/custom_fields/ABCDEF2',
                      summary: 'Supported Regions',
                      type: 'custom_fields_field',
                      updated_at: '2023-01-01T00:00:00Z',
                    },
                  },
                },
                response3: {
                  summary: 'Example: Without field_options',
                  value: {
                    field: {
                      created_at: '2023-01-01T00:00:00Z',
                      data_type: 'string',
                      description: 'The team that owns this service',
                      display_name: 'Team Owner',
                      enabled: true,
                      field_type: 'single_value',
                      id: 'ABCDEF3',
                      name: 'team_owner',
                      self: 'https://api.pagerduty.com/services/custom_fields/ABCDEF3',
                      summary: 'Team Owner',
                      type: 'custom_fields_field',
                      updated_at: '2023-01-01T00:00:00Z',
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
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
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ field: ServiceCustomFieldsFieldCreateModelSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/custom_fields/:field_id',
    describeRoute({
      tags: ['Service Custom Fields'],
      operationId: 'getServiceCustomField',
      description:
        'Show detailed information about a Custom Field for Services.\n\nScoped OAuth requires: `custom_fields.read`\n',
      summary: 'Get a Field',
      responses: {
        '200': {
          description: 'The field requested.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ field: Type.Optional(ServiceCustomFieldsFieldReadModelSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example (Default)',
                  value: {
                    field: {
                      created_at: '2023-01-01T00:00:00Z',
                      data_type: 'string',
                      description: 'The environment that the service operates in',
                      display_name: 'Environment',
                      enabled: true,
                      field_type: 'single_value_fixed',
                      id: 'ABCDEF1',
                      name: 'environment',
                      self: 'https://api.pagerduty.com/services/custom_fields/ABCDEF1',
                      summary: 'Environment',
                      type: 'custom_fields_field',
                      updated_at: '2023-01-01T00:00:00Z',
                    },
                  },
                },
                response_with_options: {
                  summary: 'Response Example (With field_options included)',
                  value: {
                    field: {
                      created_at: '2023-01-01T00:00:00Z',
                      data_type: 'string',
                      description: 'The environment that the service operates in',
                      display_name: 'Environment',
                      enabled: true,
                      field_options: [
                        {
                          created_at: '2023-01-01T00:00:00Z',
                          data: { data_type: 'string', value: 'production' },
                          id: 'OPT1',
                          type: 'field_option',
                          updated_at: '2023-01-01T00:00:00Z',
                        },
                        {
                          created_at: '2023-01-01T00:00:00Z',
                          data: { data_type: 'string', value: 'staging' },
                          id: 'OPT2',
                          type: 'field_option',
                          updated_at: '2023-01-01T00:00:00Z',
                        },
                        {
                          created_at: '2023-01-01T00:00:00Z',
                          data: { data_type: 'string', value: 'development' },
                          id: 'OPT3',
                          type: 'field_option',
                          updated_at: '2023-01-01T00:00:00Z',
                        },
                      ],
                      field_type: 'single_value_fixed',
                      id: 'ABCDEF1',
                      name: 'environment',
                      self: 'https://api.pagerduty.com/services/custom_fields/ABCDEF1',
                      summary: 'Environment',
                      type: 'custom_fields_field',
                      updated_at: '2023-01-01T00:00:00Z',
                    },
                  },
                },
              },
            },
          },
        },
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ field_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'include[]': Type.Optional(Type.Literal('field_options')) }),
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
    '/services/custom_fields/:field_id',
    describeRoute({
      tags: ['Service Custom Fields'],
      operationId: 'updateServiceCustomField',
      description:
        'Update a Custom Field for Services.\n\nScoped OAuth requires: `custom_fields.write`\n',
      summary: 'Update a Field',
      responses: {
        '200': {
          description: 'The field object updated.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ field: Type.Optional(ServiceCustomFieldsFieldReadModelSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    field: {
                      created_at: '2023-01-01T00:00:00Z',
                      data_type: 'string',
                      description: 'The production environment where this service is deployed',
                      display_name: 'Production Environment',
                      enabled: true,
                      field_options: [
                        {
                          created_at: '2023-01-01T00:00:00Z',
                          data: { data_type: 'string', value: 'production' },
                          id: 'OPT1',
                          type: 'field_option',
                          updated_at: '2023-01-02T00:00:00Z',
                        },
                        {
                          created_at: '2023-01-01T00:00:00Z',
                          data: { data_type: 'string', value: 'staging-new' },
                          id: 'OPT2',
                          type: 'field_option',
                          updated_at: '2023-01-02T00:00:00Z',
                        },
                        {
                          created_at: '2023-01-02T00:00:00Z',
                          data: { data_type: 'string', value: 'development-new' },
                          id: 'OPT4',
                          type: 'field_option',
                          updated_at: '2023-01-02T00:00:00Z',
                        },
                      ],
                      field_type: 'single_value_fixed',
                      id: 'ABCDEF1',
                      name: 'environment',
                      self: 'https://api.pagerduty.com/services/custom_fields/ABCDEF1',
                      summary: 'Production Environment',
                      type: 'custom_fields_field',
                      updated_at: '2023-01-02T00:00:00Z',
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ field_id: Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ field: ServiceCustomFieldsFieldUpdateModelSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/custom_fields/:field_id',
    describeRoute({
      tags: ['Service Custom Fields'],
      operationId: 'deleteServiceCustomField',
      description:
        'Delete a Custom Field from Services.\n\nScoped OAuth requires: `custom_fields.write`\n',
      summary: 'Delete a Field',
      responses: {
        '204': { description: 'The field was deleted successfully.' },
        '400': ArgumentErrorResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ field_id: Type.String() }))),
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
    '/services/custom_fields/:field_id/field_options',
    describeRoute({
      tags: ['Service Custom Fields'],
      operationId: 'listServiceCustomFieldOptions',
      description:
        'List all options for a given field.\n\nScoped OAuth requires: `custom_fields.read`\n',
      summary: 'List Field Options',
      responses: {
        '200': {
          description: 'List of field options.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    field_options: Type.Optional(
                      Type.Array(ServiceCustomFieldsFieldOptionReadModelSchema),
                    ),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    field_options: [
                      {
                        created_at: '2023-01-01T00:00:00Z',
                        data: { data_type: 'string', value: 'production' },
                        id: 'OPT1',
                        type: 'field_option',
                        updated_at: '2023-01-01T00:00:00Z',
                      },
                      {
                        created_at: '2023-01-01T00:00:00Z',
                        data: { data_type: 'string', value: 'staging' },
                        id: 'OPT2',
                        type: 'field_option',
                        updated_at: '2023-01-01T00:00:00Z',
                      },
                      {
                        created_at: '2023-01-01T00:00:00Z',
                        data: { data_type: 'string', value: 'development' },
                        id: 'OPT3',
                        type: 'field_option',
                        updated_at: '2023-01-01T00:00:00Z',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ field_id: Type.String() }))),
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
    '/services/custom_fields/:field_id/field_options',
    describeRoute({
      tags: ['Service Custom Fields'],
      operationId: 'createServiceCustomFieldOption',
      description:
        'Create a new option for the given field.\n\nScoped OAuth requires: `custom_fields.write`\n',
      summary: 'Create a Field Option',
      responses: {
        '201': {
          description: 'The field option created.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    field_option: Type.Optional(ServiceCustomFieldsFieldOptionReadModelSchema),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    field_option: {
                      created_at: '2023-01-01T00:00:00Z',
                      data: { data_type: 'string', value: 'production' },
                      id: 'OPT1',
                      type: 'field_option',
                      updated_at: '2023-01-01T00:00:00Z',
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ field_id: Type.String() }))),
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
      toStandardSchemaV1(
        Type.Object({ field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/custom_fields/:field_id/field_options/:field_option_id',
    describeRoute({
      tags: ['Service Custom Fields'],
      operationId: 'getServiceCustomFieldOption',
      description:
        'Get a field option for a given field.\n\nScoped OAuth requires: `custom_fields.read`\n',
      summary: 'Get a Field Option',
      responses: {
        '200': {
          description: 'The requested field option.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    field_option: Type.Optional(ServiceCustomFieldsFieldOptionReadModelSchema),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    field_option: {
                      created_at: '2023-01-01T00:00:00Z',
                      data: { data_type: 'string', value: 'production' },
                      id: 'OPT1',
                      type: 'field_option',
                      updated_at: '2023-01-01T00:00:00Z',
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ field_id: Type.String(), field_option_id: Type.String() })),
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
    '/services/custom_fields/:field_id/field_options/:field_option_id',
    describeRoute({
      tags: ['Service Custom Fields'],
      operationId: 'updateServiceCustomFieldOption',
      description:
        'Update a field option for a given field.\n\nScoped OAuth requires: `custom_fields.write`\n',
      summary: 'Update a Field Option',
      responses: {
        '200': {
          description: 'The field option updated.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    field_option: Type.Optional(ServiceCustomFieldsFieldOptionReadModelSchema),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    field_option: {
                      created_at: '2023-01-01T00:00:00Z',
                      data: { data_type: 'string', value: 'prod' },
                      id: 'OPT1',
                      type: 'field_option',
                      updated_at: '2023-01-02T00:00:00Z',
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ field_id: Type.String(), field_option_id: Type.String() })),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/custom_fields/:field_id/field_options/:field_option_id',
    describeRoute({
      tags: ['Service Custom Fields'],
      operationId: 'deleteServiceCustomFieldOption',
      description: 'Delete a field option.\n\nScoped OAuth requires: `custom_fields.write`\n',
      summary: 'Delete a Field Option',
      responses: {
        '204': { description: 'The field option was deleted successfully.' },
        '400': ArgumentErrorResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ field_id: Type.String(), field_option_id: Type.String() })),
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
  .get(
    '/services/:id/custom_fields/values',
    describeRoute({
      tags: ['Services'],
      operationId: 'getServiceCustomFieldValues',
      description:
        'Get custom field values for a service.\n\nScoped OAuth requires: `services.read`\n',
      summary: 'Get Custom Field Values',
      responses: {
        '200': {
          description: 'The list of custom field values.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    custom_fields: Type.Optional(
                      Type.Array(ServiceCustomFieldsFieldValueReadModelSchema),
                    ),
                  }),
                ),
              ),
              examples: {
                single_value_example: {
                  summary: 'Response Example',
                  value: {
                    custom_fields: [
                      {
                        data_type: 'string',
                        description: 'environment where service instance runs',
                        display_name: 'Runtime Environment',
                        field_type: 'single_value_fixed',
                        id: 'PT4KHEE',
                        name: 'environment',
                        type: 'field_value',
                        value: 'production',
                      },
                    ],
                  },
                },
                multi_value_example: {
                  summary: 'Response Example',
                  value: {
                    custom_fields: [
                      {
                        data_type: 'string',
                        description: 'environment where service instance runs',
                        display_name: 'Runtime Environment',
                        field_type: 'multi_value_fixed',
                        id: 'PT4KHEE',
                        name: 'environment',
                        type: 'field_value',
                        value: ['production', 'staging'],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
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
  .put(
    '/services/:id/custom_fields/values',
    describeRoute({
      tags: ['Services'],
      operationId: 'updateServiceCustomFieldValues',
      description:
        'Set custom field values for a service.\n\nScoped OAuth requires: `services.write`\n',
      summary: 'Update Custom Field Values',
      responses: {
        '201': {
          description: 'The custom field values were updated.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    custom_fields: Type.Array(ServiceCustomFieldsFieldValueReadModelSchema),
                  }),
                ),
              ),
              examples: {
                single_value_example: {
                  summary: 'Response Example',
                  value: {
                    custom_fields: [
                      {
                        data_type: 'string',
                        description: 'environment where service instance runs',
                        display_name: 'Runtime Environment',
                        field_type: 'single_value_fixed',
                        id: 'PT4KHEE',
                        name: 'environment',
                        type: 'field_value',
                        value: 'production',
                      },
                    ],
                  },
                },
                multi_value_example: {
                  summary: 'Response Example',
                  value: {
                    custom_fields: [
                      {
                        data_type: 'string',
                        description: 'environment where service instance runs',
                        display_name: 'Runtime Environment',
                        field_type: 'multi_value_fixed',
                        id: 'PT4KHEE',
                        name: 'environment',
                        type: 'field_value',
                        value: ['production', 'staging'],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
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
      toStandardSchemaV1(
        Type.Object({ custom_fields: Type.Array(ServiceCustomFieldsFieldValueUpdateModelSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:id/enablements',
    describeRoute({
      tags: ['Services'],
      operationId: 'listServiceFeatureEnablements',
      summary: 'Get Enablements for a Service',
      description:
        'List all feature enablement settings for a service. Currently, only the `aiops` enablement is supported.\n\nFor any account with the AIOps product addon, every service will have AIOps features enabled by default.\n\n**Warning conditions**:\n- If the account is not entitled to use AIOps features, a warning will be returned alongside the enablement data.\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.\n\nScoped OAuth requires: `services.read`\n',
      responses: {
        '200': {
          description: 'The list of feature enablement settings for the service.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    enablements: Type.Optional(
                      Type.Array(FeatureEnablementSchema, {
                        description: 'Array of feature enablement settings.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                success_response: {
                  $ref: '#/components/examples/FeatureEnablementListResponseSuccess',
                },
                response_with_warning: {
                  $ref: '#/components/examples/FeatureEnablementListResponseWarningForService',
                },
                default_response: {
                  $ref: '#/components/examples/FeatureEnablementListResponseDefault',
                },
              },
            },
          },
        },
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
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
  .put(
    '/services/:id/enablements/:feature_name',
    describeRoute({
      tags: ['Services'],
      operationId: 'updateServiceFeatureEnablement',
      summary: 'Update an Enablement for a Service',
      description:
        'Update the feature enablement setting for a specific product addon on a service. This setting controls enabling or disabling the set of features contained within the addon.\nCurrently, only `aiops` is supported as a valid feature enablement.\n\n**Warning conditions**:\n- If the account is not entitled to use AIOps features, the setting will be updated, but a warning will be returned.\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.\n\nScoped OAuth requires: `services.write`\n',
      responses: {
        '200': {
          description: 'The feature enablement setting was updated.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ enablement: Type.Optional(FeatureEnablementSchema) }),
                ),
              ),
              examples: {
                success_response: {
                  $ref: '#/components/examples/FeatureEnablementPutResponseSuccess',
                },
                response_with_warning: {
                  $ref: '#/components/examples/FeatureEnablementPutResponseWarningForService',
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), feature_name: Type.Literal('aiops') })),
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
    validator('json', toStandardSchemaV1(Type.Object({ enablement: FeatureEnablementSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
