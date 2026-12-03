import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  FieldValueChangeLogEntrySchema,
  CustomFieldValueChangeLogEntrySchema,
  AcknowledgeLogEntrySchema,
  AnnotateLogEntrySchema,
  AssignLogEntrySchema,
  DelegateLogEntrySchema,
  EscalateLogEntrySchema,
  ExhaustEscalationPathLogEntrySchema,
  NotifyLogEntrySchema,
  ReachAckLimitLogEntrySchema,
  ReachTriggerLimitLogEntrySchema,
  RepeatEscalationPathLogEntrySchema,
  ResolveLogEntrySchema,
  SnoozeLogEntrySchema,
  TriggerLogEntrySchema,
  UnacknowledgeLogEntrySchema,
  UrgencyChangeLogEntrySchema,
  ChangeEventSchema,
  IncidentNoteSchema,
  UserReferenceSchema,
  ImpactSchema,
  IncidentReferenceSchema,
  IncidentReviewSchema,
  IncidentReviewListItemSchema,
  IncidentReviewActionItemSchema,
  IncidentReviewMarkerSchema,
  IncidentTypeSchema,
  IncidentTypeCustomFieldsSchema,
  IncidentTypeCustomFieldWithOptionsSchema,
  IncidentTypeReferenceSchema,
  IncidentSchema,
  EscalationPolicyReferenceSchema,
  ServiceReferenceSchema,
  PriorityReferenceSchema,
  PaginationSchema,
  CursorPaginationSchema,
  AlertSchema,
  AlertUpdateSchema,
  IncidentBodySchema,
  StatusUpdateSchema,
  ResponderRequestSchema,
  ConferenceBridgeSchema,
  NotificationSubscriberSchema,
  NotificationSubscriberWithContextSchema,
  NotificationSubscriptionWithContextSchema,
  RelatedIncidentMachineLearningRelationshipSchema,
  RelatedIncidentServiceDependencyRelationshipSchema,
  CustomFieldsFieldSchema,
  CustomFieldsEditableFieldSchema,
  CustomFieldsFieldOptionSchema,
  CustomFieldsEditableFieldOptionSchema,
  CustomFieldsFieldWithOptionsSchema,
  CustomFieldsFieldValueSchema,
  CustomFieldsEditableFieldValueSchema,
  ArgumentErrorResponse,
  ConflictResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  PaymentRequiredResponse,
  UnauthorizedResponse,
  UnprocessableEntityResponse,
  RequestEntityTooLargeResponse,
} from '../components'

export const incidentsHandler = new Hono()
  .get(
    '/incidents',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'listIncidents',
      description:
        'List existing incidents.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      summary: 'List incidents',
      responses: {
        '200': {
          description: 'A paginated array of incidents.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({ incidents: Schema.Array(IncidentSchema) })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incidents: [
                      {
                        id: 'PT4KHLK',
                        type: 'incident',
                        summary: '[#1234] The server is on fire.',
                        self: 'https://api.pagerduty.com/incidents/PT4KHLK',
                        html_url: 'https://subdomain.pagerduty.com/incidents/PT4KHLK',
                        incident_number: 1234,
                        title: 'The server is on fire.',
                        created_at: '2015-10-06T21:30:42Z',
                        updated_at: '2015-10-06T21:40:23Z',
                        status: 'resolved',
                        incident_key: 'baf7cf21b1da41b4b0221008339ff357',
                        service: {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Mail Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                        assignments: [],
                        assigned_via: 'escalation_policy',
                        last_status_change_at: '2015-10-06T21:38:23Z',
                        resolved_at: '2015-10-06T21:38:23Z',
                        first_trigger_log_entry: {
                          id: 'Q02JTSNZWHSEKV',
                          type: 'trigger_log_entry_reference',
                          summary: 'Triggered through the API',
                          self: 'https://api.pagerduty.com/log_entries/Q02JTSNZWHSEKV?incident_id=PT4KHLK',
                          html_url:
                            'https://subdomain.pagerduty.com/incidents/PT4KHLK/log_entries/Q02JTSNZWHSEKV',
                        },
                        alert_counts: { all: 2, triggered: 0, resolved: 2 },
                        is_mergeable: true,
                        incident_type: { name: 'incident_default' },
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
                        pending_actions: [],
                        acknowledgements: [],
                        alert_grouping: {
                          grouping_type: 'advanced',
                          started_at: '2015-10-06T21:30:42Z',
                          ended_at: null,
                          alert_grouping_active: true,
                        },
                        last_status_change_by: {
                          id: 'PXPGF42',
                          type: 'user_reference',
                          summary: 'Earline Greenholt',
                          self: 'https://api.pagerduty.com/users/PXPGF42',
                          html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                        },
                        priority: {
                          id: 'P53ZZH5',
                          type: 'priority_reference',
                          summary: 'P2',
                          self: 'https://api.pagerduty.com/priorities/P53ZZH5',
                        },
                        resolve_reason: null,
                        conference_bridge: {
                          conference_number: '+1-415-555-1212,,,,1234#',
                          conference_url: 'https://example.com/acb-123',
                        },
                        incidents_responders: [],
                        responder_requests: [],
                        urgency: 'high',
                      },
                    ],
                    limit: 1,
                    offset: 0,
                    more: true,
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          total: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          date_range: Schema.optionalKey(Schema.Literal('all')),
          incident_key: Schema.optionalKey(Schema.String),
          'service_ids[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
            ),
          ),
          'team_ids[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
            ),
          ),
          'user_ids[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
            ),
          ),
          'urgencies[]': Schema.optionalKey(Schema.Literals(['high', 'low'])),
          time_zone: Schema.optionalKey(Schema.String),
          'statuses[]': Schema.optionalKey(
            Schema.Literals(['triggered', 'acknowledged', 'resolved']),
          ),
          sort_by: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String).check(Schema.isMaxLength(2), Schema.isUnique()),
              ),
            ),
          ),
          'include[]': Schema.optionalKey(
            Schema.Literals([
              'acknowledgers',
              'agents',
              'assignees',
              'conference_bridge',
              'escalation_policies',
              'first_trigger_log_entries',
              'priorities',
              'services',
              'teams',
              'users',
            ]),
          ),
          since: Schema.optionalKey(Schema.String),
          until: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'updateIncidents',
      description:
        'Acknowledge, resolve, escalate or reassign one or more incidents.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nA maximum of 250 incidents may be updated at a time. If more than this number of incidents are given, the API will respond with status 413 (Request Entity Too Large).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n\nThis API operation has operation specific rate limits. See the [Rate Limits](https://developer.pagerduty.com/docs/72d3b724589e3-rest-api-rate-limits) page for more information.\n',
      summary: 'Manage incidents',
      responses: {
        '200': {
          description: 'All of the updates succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({ incidents: Schema.Array(IncidentSchema) })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incidents: [
                      {
                        id: 'PT4KHLK',
                        type: 'incident',
                        summary: '[#1234] The server is on fire.',
                        self: 'https://api.pagerduty.com/incidents/PT4KHLK',
                        html_url: 'https://subdomain.pagerduty.com/incidents/PT4KHLK',
                        incident_number: 1234,
                        created_at: '2015-10-06T21:30:42Z',
                        updated_at: '2015-10-06T21:40:23Z',
                        status: 'resolved',
                        title: 'The server is on fire.',
                        alert_counts: { all: 2, triggered: 0, resolved: 2 },
                        pending_actions: [
                          { type: 'unacknowledge', at: '2015-11-10T01:02:52Z' },
                          { type: 'resolve', at: '2015-11-10T04:31:52Z' },
                        ],
                        incident_key: 'baf7cf21b1da41b4b0221008339ff357',
                        service: {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Mail Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                        assigned_via: 'escalation_policy',
                        assignments: [
                          {
                            at: '2015-11-10T00:31:52Z',
                            assignee: {
                              id: 'PXPGF42',
                              type: 'user_reference',
                              summary: 'Earline Greenholt',
                              self: 'https://api.pagerduty.com/users/PXPGF42',
                              html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                            },
                          },
                        ],
                        acknowledgements: [
                          {
                            at: '2015-11-10T00:32:52Z',
                            acknowledger: {
                              id: 'PXPGF42',
                              type: 'user_reference',
                              summary: 'Earline Greenholt',
                              self: 'https://api.pagerduty.com/users/PXPGF42',
                              html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                            },
                          },
                        ],
                        resolved_at: '2015-10-06T21:38:23Z',
                        last_status_change_at: '2015-10-06T21:38:23Z',
                        last_status_change_by: {
                          id: 'PXPGF42',
                          type: 'user_reference',
                          summary: 'Earline Greenholt',
                          self: 'https://api.pagerduty.com/users/PXPGF42',
                          html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                        },
                        first_trigger_log_entry: {
                          id: 'Q02JTSNZWHSEKV',
                          type: 'trigger_log_entry_reference',
                          summary: 'Triggered through the API',
                          self: 'https://api.pagerduty.com/log_entries/Q02JTSNZWHSEKV?incident_id=PT4KHLK',
                          html_url:
                            'https://subdomain.pagerduty.com/incidents/PT4KHLK/log_entries/Q02JTSNZWHSEKV',
                        },
                        incident_type: { name: 'major_incident' },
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
                        urgency: 'high',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '413': RequestEntityTooLargeResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          total: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          from: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          incidents: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'The id of the incident to update.' }),
              type: Schema.Literals(['incident', 'incident_reference']).annotate({
                description: 'The incident type.',
              }),
              status: Schema.optionalKey(
                Schema.Literals(['resolved', 'acknowledged', 'triggered']).annotate({
                  description:
                    'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
                }),
              ),
              resolution: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
                }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A succinct description of the nature, symptoms, cause, or effect of the incident.',
                }),
              ),
              priority: Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    id: Schema.String.annotate({ description: 'The ID of the priority.' }),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The user-provided short name of the priority.',
                      }),
                    ),
                    type: Schema.Literals(['priority', 'priority_reference']).annotate({
                      description: 'The type of the reference.',
                    }),
                  }),
                  Schema.String.annotate({
                    description:
                      'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                  }),
                ]).annotate({
                  description:
                    'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
                }),
              ),
              escalation_level: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Escalate the incident to this level in the escalation policy.',
                }),
              ),
              assignments: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({ assignee: Schema.optionalKey(UserReferenceSchema) }),
                ).annotate({ description: 'Assign the incident to these assignees.' }),
              ),
              incident_type: Schema.optionalKey(IncidentTypeReferenceSchema),
              escalation_policy: Schema.optionalKey(EscalationPolicyReferenceSchema),
              urgency: Schema.optionalKey(
                Schema.Literals(['high', 'low']).annotate({
                  description: 'The urgency of the incident.',
                }),
              ),
              conference_bridge: Schema.optionalKey(ConferenceBridgeSchema),
            }),
          ).annotate({ description: 'An array of incidents, including the parameters to update.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'createIncident',
      description:
        'Create an incident synchronously without a corresponding event from a monitoring service.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n\nThis API operation has operation specific rate limits. See the [Rate Limits](https://developer.pagerduty.com/docs/72d3b724589e3-rest-api-rate-limits) page for more information.\n',
      summary: 'Create an Incident',
      responses: {
        '201': {
          description: 'The incident object created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ incident: IncidentSchema })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incident: {
                      id: 'PT4KHLK',
                      type: 'incident',
                      title: 'The server is on fire.',
                      summary: '[#1234] The server is on fire.',
                      self: 'https://api.pagerduty.com/incidents/PT4KHLK',
                      html_url: 'https://subdomain.pagerduty.com/incidents/PT4KHLK',
                      incident_number: 1234,
                      created_at: '2015-10-06T21:30:42Z',
                      updated_at: '2015-10-06T21:40:23Z',
                      status: 'triggered',
                      incident_key: 'baf7cf21b1da41b4b0221008339ff357',
                      service: {
                        id: 'PWIXJZS',
                        type: 'service_reference',
                        summary: 'My Mail Service',
                        self: 'https://api.pagerduty.com/services/PWIXJZS',
                        html_url: 'https://subdomain.pagerduty.com/service-directory/PWIXJZS',
                      },
                      priority: {
                        id: 'P53ZZH5',
                        type: 'priority_reference',
                        summary: 'P2',
                        self: 'https://api.pagerduty.com/priorities/P53ZZH5',
                      },
                      assigned_via: 'escalation_policy',
                      assignments: [
                        {
                          at: '2015-11-10T00:31:52Z',
                          assignee: {
                            id: 'PXPGF42',
                            type: 'user_reference',
                            summary: 'Earline Greenholt',
                            self: 'https://api.pagerduty.com/users/PXPGF42',
                            html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                          },
                        },
                      ],
                      resolved_at: null,
                      last_status_change_at: '2015-10-06T21:38:23Z',
                      last_status_change_by: {
                        id: 'PXPGF42',
                        type: 'user_reference',
                        summary: 'Earline Greenholt',
                        self: 'https://api.pagerduty.com/users/PXPGF42',
                        html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                      },
                      first_trigger_log_entry: {
                        id: 'Q02JTSNZWHSEKV',
                        type: 'trigger_log_entry_reference',
                        summary: 'Triggered through the API',
                        self: 'https://api.pagerduty.com/log_entries/Q02JTSNZWHSEKV?incident_id=PT4KHLK',
                        html_url:
                          'https://subdomain.pagerduty.com/incidents/PT4KHLK/log_entries/Q02JTSNZWHSEKV',
                      },
                      incident_type: { name: 'major_incident' },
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
                      urgency: 'high',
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          from: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          incident: Schema.Struct({
            type: Schema.Literal('incident'),
            title: Schema.String.annotate({
              description:
                'A succinct description of the nature, symptoms, cause, or effect of the incident.',
            }),
            service: ServiceReferenceSchema,
            priority: Schema.optionalKey(PriorityReferenceSchema),
            urgency: Schema.optionalKey(
              Schema.Literals(['high', 'low']).annotate({
                description: 'The urgency of the incident',
              }),
            ),
            body: Schema.optionalKey(IncidentBodySchema),
            incident_key: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A string which identifies the incident. Sending subsequent requests referencing the same service and with the same incident_key will result in those requests being rejected if an open incident matches that incident_key.',
              }),
            ),
            assignments: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({ assignee: Schema.optionalKey(UserReferenceSchema) }),
              ).annotate({
                description:
                  'Assign the incident to these assignees. Cannot be specified if an escalation policy is given.',
              }),
            ),
            incident_type: Schema.optionalKey(IncidentTypeReferenceSchema),
            escalation_policy: Schema.optionalKey(EscalationPolicyReferenceSchema),
            conference_bridge: Schema.optionalKey(ConferenceBridgeSchema),
          }).annotate({ description: 'Details of the incident to be created.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'getIncident',
      description:
        'Show detailed information about an incident. Accepts either an incident id, or an incident number.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      summary: 'Get an incident',
      responses: {
        '200': {
          description: 'The incident requested.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ incident: IncidentSchema })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incident: {
                      id: 'PT4KHLK',
                      type: 'incident',
                      summary: '[#1234] The server is on fire.',
                      self: 'https://api.pagerduty.com/incidents/PT4KHLK',
                      html_url: 'https://subdomain.pagerduty.com/incidents/PT4KHLK',
                      incident_number: 1234,
                      title: 'The server is on fire.',
                      created_at: '2015-10-06T21:30:42Z',
                      updated_at: '2015-10-06T21:40:23Z',
                      status: 'acknowledged',
                      incident_key: 'baf7cf21b1da41b4b0221008339ff357',
                      service: {
                        id: 'PIJ90N7',
                        type: 'service_reference',
                        summary: 'My Mail Service',
                        self: 'https://api.pagerduty.com/services/PIJ90N7',
                        html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                      },
                      assignments: [
                        {
                          at: '2015-11-10T00:31:52Z',
                          assignee: {
                            id: 'PXPGF42',
                            type: 'user_reference',
                            summary: 'Earline Greenholt',
                            self: 'https://api.pagerduty.com/users/PXPGF42',
                            html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                          },
                        },
                      ],
                      assigned_via: 'escalation_policy',
                      last_status_change_at: '2015-10-06T21:38:23Z',
                      resolved_at: null,
                      first_trigger_log_entry: {
                        id: 'Q02JTSNZWHSEKV',
                        type: 'trigger_log_entry_reference',
                        summary: 'Triggered through the API',
                        self: 'https://api.pagerduty.com/log_entries/Q02JTSNZWHSEKV?incident_id=PT4KHLK',
                        html_url:
                          'https://subdomain.pagerduty.com/incidents/PT4KHLK/log_entries/Q02JTSNZWHSEKV',
                      },
                      alert_counts: { all: 2, triggered: 1, resolved: 1 },
                      is_mergeable: true,
                      incident_type: { name: 'incident_default' },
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
                      pending_actions: [
                        { type: 'unacknowledge', at: '2015-11-10T01:02:52Z' },
                        { type: 'resolve', at: '2015-11-10T04:31:52Z' },
                      ],
                      acknowledgements: [
                        {
                          at: '2015-11-10T00:32:52Z',
                          acknowledger: {
                            id: 'PXPGF42',
                            type: 'user_reference',
                            summary: 'Earline Greenholt',
                            self: 'https://api.pagerduty.com/users/PXPGF42',
                            html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                          },
                        },
                      ],
                      alert_grouping: {
                        grouping_type: 'advanced',
                        started_at: '2015-10-06T21:30:42Z',
                        ended_at: null,
                        alert_grouping_active: true,
                      },
                      last_status_change_by: {
                        id: 'PXPGF42',
                        type: 'user_reference',
                        summary: 'Earline Greenholt',
                        self: 'https://api.pagerduty.com/users/PXPGF42',
                        html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                      },
                      priority: {
                        id: 'P53ZZH5',
                        type: 'priority_reference',
                        summary: 'P2',
                        self: 'https://api.pagerduty.com/priorities/P53ZZH5',
                      },
                      resolve_reason: null,
                      conference_bridge: {
                        conference_number: '+1-415-555-1212,,,,1234#',
                        conference_url: 'https://example.com/acb-123',
                      },
                      incidents_responders: [
                        {
                          state: 'pending',
                          user: {
                            id: 'PL7A2O4',
                            type: 'user_reference',
                            summary: 'Lee Turner',
                            self: 'https://api.pagerduty.com/users/PL7A2O4',
                            html_url: 'https://subdomain.pagerduty.com/users/PL7A2O4',
                            avatar_url:
                              'https://pd-static-assets.pagerduty.com/users/blank-avatar.png',
                          },
                          incident: {
                            id: 'PXP12GZ',
                            type: 'incident_reference',
                            summary: 'Ongoing Incident in Mailroom',
                            self: 'https://api.pagerduty.com/incidents/PXP12GZ',
                            html_url: 'https://subdomain.pagerduty.com/incidents/PXP12GZ',
                          },
                          updated_at: '2018-08-09T14:40:48-07:00',
                          message: 'Please help with issue - join bridge at +1(234)-567-8910',
                          requester: {
                            id: 'P09TT3C',
                            type: 'user_reference',
                            summary: 'Jane Doe',
                            self: 'https://api.pagerduty.com/users/P09TT3C',
                            html_url: 'https://subdomain.pagerduty.com/users/P09TT3C',
                            avatar_url:
                              'https://pd-static-assets.pagerduty.com/users/blank-avatar.png',
                          },
                          requested_at: '2018-08-09T21:40:49Z',
                        },
                      ],
                      responder_requests: [
                        {
                          incident: {
                            id: 'PXP12GZ',
                            type: 'incident_reference',
                            summary: 'Ongoing Incident in Mailroom',
                            self: 'https://api.pagerduty.com/incidents/PXP12GZ',
                            html_url: 'https://subdomain.pagerduty.com/incidents/PXP12GZ',
                          },
                          requester: {
                            id: 'P09TT3C',
                            type: 'user_reference',
                            summary: 'Jane Doe',
                            self: 'https://api.pagerduty.com/users/P09TT3C',
                            html_url: 'https://subdomain.pagerduty.com/users/P09TT3C',
                          },
                          requested_at: '2018-08-16T14:55:17-07:00',
                          message: 'Please help with issue - join bridge at +1(234)-567-8910',
                          responder_request_targets: [
                            {
                              responder_request_target: {
                                type: 'user',
                                id: 'PL7A2O4',
                                incidents_responders: [
                                  {
                                    state: 'pending',
                                    user: {
                                      id: 'PL7A2O4',
                                      type: 'user_reference',
                                      summary: 'Lee Turner',
                                      self: 'https://api.pagerduty.com/users/PL7A2O4',
                                      html_url: 'https://subdomain.pagerduty.com/users/PL7A2O4',
                                      avatar_url:
                                        'https://pd-static-assets.pagerduty.com/users/blank-avatar.png',
                                    },
                                    incident: {
                                      id: 'PXP12GZ',
                                      type: 'incident_reference',
                                      summary: 'Ongoing Incident in Mailroom',
                                      self: 'https://api.pagerduty.com/incidents/PXP12GZ',
                                      html_url: 'https://subdomain.pagerduty.com/incidents/PXP12GZ',
                                    },
                                    updated_at: '2018-08-09T14:40:48-07:00',
                                    message:
                                      'Please help with issue - join bridge at +1(234)-567-8910',
                                    requester: {
                                      id: 'P09TT3C',
                                      type: 'user_reference',
                                      summary: 'Jane Doe',
                                      self: 'https://api.pagerduty.com/users/P09TT3C',
                                      html_url: 'https://subdomain.pagerduty.com/users/P09TT3C',
                                      avatar_url:
                                        'https://pd-static-assets.pagerduty.com/users/blank-avatar.png',
                                    },
                                    requested_at: '2018-08-09T21:40:49Z',
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      ],
                      urgency: 'high',
                      custom_fields: [
                        {
                          id: 'PT4KHEE',
                          type: 'field_value',
                          name: 'environment',
                          display_name: 'Runtime Environment',
                          description: 'environment where incident occurred',
                          data_type: 'string',
                          field_type: 'single_value_fixed',
                          value: 'production',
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
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'include[]': Schema.optionalKey(
            Schema.Literals([
              'acknowledgers',
              'agents',
              'assignees',
              'conference_bridge',
              'custom_fields',
              'escalation_policies',
              'first_trigger_log_entries',
              'priorities',
              'services',
              'teams',
              'users',
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'updateIncident',
      description:
        'Acknowledge, resolve, escalate or reassign an incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      summary: 'Update an incident',
      responses: {
        '200': {
          description: 'The incident was updated.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ incident: IncidentSchema })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incident: {
                      id: 'PT4KHLK',
                      type: 'incident',
                      summary: '[#1234] The server is on fire.',
                      self: 'https://api.pagerduty.com/incidents/PT4KHLK',
                      html_url: 'https://subdomain.pagerduty.com/incidents/PT4KHLK',
                      incident_number: 1234,
                      created_at: '2015-10-06T21:30:42Z',
                      updated_at: '2015-10-06T21:40:23Z',
                      status: 'resolved',
                      title: 'The server is on fire.',
                      pending_actions: [
                        { type: 'unacknowledge', at: '2015-11-10T01:02:52Z' },
                        { type: 'resolve', at: '2015-11-10T04:31:52Z' },
                      ],
                      incident_key: 'baf7cf21b1da41b4b0221008339ff357',
                      service: {
                        id: 'PIJ90N7',
                        type: 'service_reference',
                        summary: 'My Mail Service',
                        self: 'https://api.pagerduty.com/services/PIJ90N7',
                        html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                      },
                      priority: {
                        id: 'P53ZZH5',
                        type: 'priority_reference',
                        summary: 'P2',
                        self: 'https://api.pagerduty.com/priorities/P53ZZH5',
                      },
                      assigned_via: 'escalation_policy',
                      assignments: [
                        {
                          at: '2015-11-10T00:31:52Z',
                          assignee: {
                            id: 'PXPGF42',
                            type: 'user_reference',
                            summary: 'Earline Greenholt',
                            self: 'https://api.pagerduty.com/users/PXPGF42',
                            html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                          },
                        },
                      ],
                      acknowledgements: [
                        {
                          at: '2015-11-10T00:32:52Z',
                          acknowledger: {
                            id: 'PXPGF42',
                            type: 'user_reference',
                            summary: 'Earline Greenholt',
                            self: 'https://api.pagerduty.com/users/PXPGF42',
                            html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                          },
                        },
                      ],
                      resolved_at: '2015-10-06T21:38:23Z',
                      last_status_change_at: '2015-10-06T21:38:23Z',
                      last_status_change_by: {
                        id: 'PXPGF42',
                        type: 'user_reference',
                        summary: 'Earline Greenholt',
                        self: 'https://api.pagerduty.com/users/PXPGF42',
                        html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                      },
                      first_trigger_log_entry: {
                        id: 'Q02JTSNZWHSEKV',
                        type: 'trigger_log_entry_reference',
                        summary: 'Triggered through the API',
                        self: 'https://api.pagerduty.com/log_entries/Q02JTSNZWHSEKV?incident_id=PT4KHLK',
                        html_url:
                          'https://subdomain.pagerduty.com/incidents/PT4KHLK/log_entries/Q02JTSNZWHSEKV',
                      },
                      incident_type: { name: 'major_incident' },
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
                      urgency: 'high',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          from: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          incident: Schema.Struct({
            type: Schema.Literals(['incident', 'incident_reference']).annotate({
              description: 'The incident type.',
            }),
            status: Schema.optionalKey(
              Schema.Literals(['resolved', 'acknowledged', 'triggered']).annotate({
                description:
                  'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
              }),
            ),
            priority: Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  id: Schema.String.annotate({ description: 'The ID of the priority.' }),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The user-provided short name of the priority.',
                    }),
                  ),
                  type: Schema.Literals(['priority', 'priority_reference']).annotate({
                    description: 'The type of the reference.',
                  }),
                }),
                Schema.String.annotate({
                  description:
                    'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                }),
              ]).annotate({
                description:
                  'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
              }),
            ),
            resolution: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
              }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({ description: 'The new title of the incident.' }),
            ),
            escalation_level: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Escalate the incident to this level in the escalation policy.',
              }),
            ),
            assignments: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({ assignee: Schema.optionalKey(UserReferenceSchema) }),
              ).annotate({ description: 'Assign the incident to these assignees.' }),
            ),
            incident_type: Schema.optionalKey(IncidentTypeReferenceSchema),
            escalation_policy: Schema.optionalKey(EscalationPolicyReferenceSchema),
            urgency: Schema.optionalKey(
              Schema.Literals(['high', 'low']).annotate({
                description: 'The urgency of the incident.',
              }),
            ),
            conference_bridge: Schema.optionalKey(ConferenceBridgeSchema),
            service: Schema.optionalKey(
              Schema.Struct({
                id: Schema.String.annotate({ description: 'The ID of the service.' }),
                type: Schema.Literal('service_reference').annotate({
                  description: 'The type of the reference.',
                }),
              }).annotate({ description: 'Assign the incident to this service.' }),
            ),
          }).annotate({ description: 'The parameters of the incident to update.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/alerts',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'listIncidentAlerts',
      description:
        'List alerts for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      summary: 'List alerts for an incident',
      responses: {
        '200': {
          description: "A paginated array of the incident's alerts.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({ alerts: Schema.Array(AlertSchema) })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    alerts: [
                      {
                        id: 'PT4KHLK',
                        type: 'alert',
                        summary: 'The server is on fire.',
                        self: 'https://api.pagerduty.com/incidents/PT4KHLK/alerts/PXPGF42',
                        html_url: 'https://subdomain.pagerduty.com/alerts/PXPGF42',
                        created_at: '2015-10-06T21:30:42Z',
                        status: 'resolved',
                        alert_key: 'baf7cf21b1da41b4b0221008339ff357',
                        service: {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Mail Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                        body: {
                          type: 'alert_body',
                          contexts: [{ type: 'link' }],
                          details: { customKey: 'Server is on fire!', customKey2: 'Other stuff!' },
                        },
                        incident: { id: 'PT4KHLK', type: 'incident_reference' },
                        suppressed: false,
                        severity: 'critical',
                        integration: {
                          id: 'PQ12345',
                          type: 'generic_email_inbound_integration_reference',
                          summary: 'Email Integration',
                          self: 'https://api.pagerduty.com/services/PIJ90N7/integrations/PQ12345',
                          html_url:
                            'https://subdomain.pagerduty.com/services/PIJ90N7/integrations/PQ12345',
                        },
                      },
                    ],
                    limit: 1,
                    offset: 0,
                    more: true,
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          total: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          alert_key: Schema.optionalKey(Schema.String),
          'statuses[]': Schema.optionalKey(Schema.Literals(['triggered', 'resolved'])),
          sort_by: Schema.optionalKey(
            Schema.Literals([
              'created_at',
              'resolved_at',
              'created_at:asc',
              'created_at:desc',
              'resolved_at:asc',
              'resolved_at:desc',
            ]),
          ),
          'include[]': Schema.optionalKey(
            Schema.Literals(['services', 'first_trigger_log_entries', 'incidents']),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/alerts',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'updateIncidentAlerts',
      description:
        'Resolve multiple alerts or associate them with different incidents.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved. An alert represents a digital signal that was emitted to PagerDuty by the monitoring systems that detected or identified the issue.\n\nA maximum of 250 alerts may be updated at a time. If more than this number of alerts are given, the API will respond with status 413 (Request Entity Too Large).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      summary: 'Manage alerts',
      responses: {
        '200': {
          description: 'All of the updates succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({ alerts: Schema.Array(AlertSchema) })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    alerts: [
                      {
                        id: 'PT4KHLK',
                        type: 'alert',
                        summary: 'The server is on fire.',
                        self: 'https://api.pagerduty.com/incidents/PT4KHLK/alerts/PXPGF42',
                        html_url: 'https://subdomain.pagerduty.com/alerts/PXPGF42',
                        created_at: '2015-10-06T21:30:42Z',
                        status: 'resolved',
                        alert_key: 'baf7cf21b1da41b4b0221008339ff357',
                        service: {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Mail Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                        body: {
                          type: 'alert_body',
                          contexts: [{ type: 'link' }],
                          details: { customKey: 'Server is on fire!', customKey2: 'Other stuff!' },
                        },
                        incident: { id: 'PPVZH9X', type: 'incident_reference' },
                        suppressed: false,
                        severity: 'critical',
                      },
                    ],
                    limit: 1,
                    offset: 0,
                    more: true,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '413': RequestEntityTooLargeResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          total: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          from: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alerts: Schema.Array(AlertUpdateSchema).annotate({
            description: 'An array of alerts, including the parameters to update for each alert.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/alerts/:alert_id',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'getIncidentAlert',
      description:
        'Show detailed information about an alert. Accepts an alert id.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nWhen a service sends an event to PagerDuty, an alert and corresponding incident is triggered in PagerDuty.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      summary: 'Get an alert',
      responses: {
        '200': {
          description: 'The alert requested.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ alert: AlertSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    alert: {
                      id: 'PT4KHLK',
                      type: 'alert',
                      summary: 'The server is on fire.',
                      self: 'https://api.pagerduty.com/incident/PT4KHLX/alerts/PT4KHLK',
                      html_url: 'https://subdomain.pagerduty.com/alerts/PT4KHLK',
                      created_at: '2015-10-06T21:30:42Z',
                      status: 'resolved',
                      alert_key: 'baf7cf21b1da41b4b0221008339ff357',
                      service: {
                        id: 'PIJ90N7',
                        type: 'service_reference',
                        summary: 'My Mail Service',
                        self: 'https://api.pagerduty.com/services/PIJ90N7',
                        html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                      },
                      incident: {
                        id: 'PT4KHLX',
                        type: 'incident_reference',
                        summary: '[#1234] The server is on fire.',
                        self: 'https://api.pagerduty.com/incidents/PT4KHLX',
                        html_url: 'https://subdomain.pagerduty.com/incidents/PT4KHLX',
                      },
                      suppressed: false,
                      severity: 'critical',
                      integration: {
                        id: 'PQ12345',
                        type: 'generic_email_inbound_integration_reference',
                        summary: 'Email Integration',
                        self: 'https://api.pagerduty.com/services/PIJ90N7/integrations/PQ12345',
                        html_url:
                          'https://subdomain.pagerduty.com/services/PIJ90N7/integrations/PQ12345',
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
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, alert_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/alerts/:alert_id',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'updateIncidentAlert',
      description:
        'Resolve an alert or associate an alert with a new parent incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nWhen a service sends an event to PagerDuty, an alert and corresponding incident is triggered in PagerDuty.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      summary: 'Update an alert',
      responses: {
        '200': {
          description: 'The alert that was updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ alert: AlertSchema }))),
              examples: {
                request: {
                  summary: 'Request Example',
                  value: {
                    alert: {
                      type: 'alert',
                      status: 'resolved',
                      incident: { id: 'PEYSGVF', type: 'incident_reference' },
                      body: {
                        type: 'alert_body',
                        contexts: [{ type: 'link' }],
                        details: { customKey: 'Server is on fire!', customKey2: 'Other stuff!' },
                      },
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, alert_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          from: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ alert: AlertUpdateSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/business_services/:business_service_id/impacts',
    describeRoute({
      summary: "Manually change an Incident's Impact on a Business Service.",
      tags: ['Incidents'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    relation: Schema.optionalKey(Schema.Literals(['impacted', 'not_impacted'])),
                  }).annotate({ description: '' }),
                ),
              ),
              examples: {
                response: { summary: 'Response Example', value: { relation: 'impacted' } },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
        '429': TooManyRequestsResponse,
      },
      operationId: 'putIncidentManualBusinessServiceAssociation',
      description:
        'Change Impact of an Incident on a Business Service.\nScoped OAuth requires: `incidents.write`\n',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, business_service_id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ relation: Schema.Literals(['impacted', 'not_impacted']) }).annotate({
          description: '',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/business_services/impacts',
    describeRoute({
      summary: 'List Business Services impacted by the given Incident',
      tags: ['Incidents'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = CursorPaginationSchema
                    const M1 = Schema.Struct({
                      services: Schema.optionalKey(Schema.Array(ImpactSchema)),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    limit: 100,
                    next_cursor: null,
                    services: [
                      {
                        id: 'PD1234',
                        name: 'Web API',
                        type: 'business_service',
                        status: 'impacted',
                      },
                      {
                        id: 'PF9KMXH',
                        name: 'Analytics Backend',
                        type: 'business_service',
                        status: 'impacted',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
        '429': TooManyRequestsResponse,
      },
      operationId: 'getIncidentImpactedBusinessServices',
      description:
        'Retrieve a list of Business Services that are being impacted by the given Incident.\nScoped OAuth requires: `incidents.read`\n',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/custom_fields/values',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'getIncidentFieldValues',
      description:
        'Get custom field values for an incident.\n\n<!-- theme: warning -->\n\nScoped OAuth requires: `incidents.read`\n',
      summary: 'Get Custom Field Values',
      responses: {
        '200': {
          description: 'The list of custom field values.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ custom_fields: Schema.Array(CustomFieldsFieldValueSchema) }),
                ),
              ),
              examples: {
                single_value_example: {
                  summary: 'Response Example',
                  value: {
                    custom_fields: [
                      {
                        id: 'PT4KHEE',
                        type: 'field_value',
                        name: 'environment',
                        display_name: 'Runtime Environment',
                        description: 'environment where incident occurred',
                        data_type: 'string',
                        field_type: 'single_value_fixed',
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
                        id: 'PT4KHEE',
                        type: 'field_value',
                        name: 'environment',
                        display_name: 'Runtime Environment',
                        description: 'environment where incident occurred',
                        data_type: 'string',
                        field_type: 'multi_value_fixed',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/custom_fields/values',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'setIncidentFieldValues',
      description:
        'Set custom field values for an incident.\n\nScoped OAuth requires: `incidents.write`\n',
      summary: 'Update Custom Field Values',
      responses: {
        '201': {
          description: 'Custom field values were updated.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ custom_fields: Schema.Array(CustomFieldsFieldValueSchema) }),
                ),
              ),
              examples: {
                single_value_example: {
                  summary: 'Response Example',
                  value: {
                    custom_fields: [
                      {
                        id: 'PT4KHEE',
                        type: 'field_value',
                        name: 'environment',
                        display_name: 'Runtime Environment',
                        description: 'environment where incident occurred',
                        data_type: 'string',
                        field_type: 'single_value_fixed',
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
                        id: 'PT4KHEE',
                        type: 'field_value',
                        name: 'environment',
                        display_name: 'Runtime Environment',
                        description: 'environment where incident occurred',
                        data_type: 'string',
                        field_type: 'single_value_fixed',
                        value: 'production',
                      },
                    ],
                  },
                },
                response3: {
                  summary: 'Response Example',
                  value: {
                    custom_fields: [
                      {
                        id: 'PT4KHEE',
                        type: 'field_value',
                        name: 'environment',
                        display_name: 'Runtime Environment',
                        description: 'environment where incident occurred',
                        data_type: 'string',
                        field_type: 'multi_value_fixed',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_fields: Schema.Array(CustomFieldsEditableFieldValueSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/log_entries',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'listIncidentLogEntries',
      description:
        'List log entries for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nA Log Entry are a record of all events on your account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      summary: 'List log entries for an incident',
      responses: {
        '200': {
          description: "A paginated array of the incident's log entries.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({
                      log_entries: Schema.Array(
                        Schema.Union([
                          AcknowledgeLogEntrySchema,
                          AnnotateLogEntrySchema,
                          AssignLogEntrySchema,
                          DelegateLogEntrySchema,
                          EscalateLogEntrySchema,
                          ExhaustEscalationPathLogEntrySchema,
                          NotifyLogEntrySchema,
                          ReachAckLimitLogEntrySchema,
                          ReachTriggerLimitLogEntrySchema,
                          RepeatEscalationPathLogEntrySchema,
                          ResolveLogEntrySchema,
                          SnoozeLogEntrySchema,
                          TriggerLogEntrySchema,
                          UnacknowledgeLogEntrySchema,
                          UrgencyChangeLogEntrySchema,
                          FieldValueChangeLogEntrySchema,
                          CustomFieldValueChangeLogEntrySchema,
                        ]),
                      ),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    log_entries: [
                      {
                        id: 'Q02JTSNZWHSEKV',
                        type: 'trigger_log_entry',
                        summary: 'Triggered through the API',
                        self: 'https://api.pagerduty.com/log_entries/Q02JTSNZWHSEKV?incident_id=PT4KHLK',
                        html_url:
                          'https://subdomain.pagerduty.com/incidents/PT4KHLK/log_entries/Q02JTSNZWHSEKV',
                        created_at: '2015-11-07T00:14:20Z',
                        agent: {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Mail Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                        channel: { type: 'api' },
                        incident: {
                          id: 'PT4KHLK',
                          type: 'incident_reference',
                          summary: '[#1234] The server is on fire.',
                          self: 'https://api.pagerduty.com/incidents/PT4KHLK',
                          html_url: 'https://subdomain.pagerduty.com/incidents/PT4KHLK',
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
                        contexts: [],
                        event_details: {
                          description: 'Tasks::SFDCValidator - PD_Data__c - duplicates',
                        },
                      },
                    ],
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          total: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          time_zone: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          is_overview: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          'include[]': Schema.optionalKey(
            Schema.Literals(['incidents', 'services', 'channels', 'teams']),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/merge',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'mergeIncidents',
      description:
        "Merge a list of source incidents into the target [incident](https://developer.pagerduty.com/api-reference/a47605517c19a-api-concepts#incidents).\n\nAfter the merge is performed the target incident will contain the source incidents' [alerts](https://developer.pagerduty.com/api-reference/a47605517c19a-api-concepts#alerts),\nand the source incidents will be resolved.\n\nOnly incidents that have alerts or incidents that were created manually in the UI can be merged.\n\nOpen incidents cannot be merged into a resolved incident. The target incident must be open.\n\nAn incident cannot have more than 1000 alerts. The server will return an error if merging the source incidents\nwill result in the target incident having more than 1000 alerts.\n\nScoped OAuth requires: `incidents.write`\n",
      summary: 'Merge incidents',
      responses: {
        '200': {
          description:
            'The target incident, which now contains all the alerts from the source incident.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ incident: IncidentReferenceSchema })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incident: {
                      id: 'PT4KHLK',
                      type: 'incident_reference',
                      summary: '[#1234] The server is on fire.',
                      self: 'https://api.pagerduty.com/incidents/PT4KHLK',
                      html_url: 'https://subdomain.pagerduty.com/incidents/PT4KHLK',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          from: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_incidents: Schema.Array(IncidentReferenceSchema).annotate({
            description:
              'The source incidents that will be merged into the target incident and resolved.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/notes',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'listIncidentNotes',
      description:
        'List existing notes for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      summary: 'List notes for an incident',
      responses: {
        '200': {
          description: 'An array of notes.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ notes: Schema.Array(IncidentNoteSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    notes: [
                      {
                        id: 'PWL7QXS',
                        user: {
                          id: 'PXPGF42',
                          type: 'user_reference',
                          summary: 'Earline Greenholt',
                          self: 'https://api.pagerduty.com/users/PXPGF42',
                          html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                        },
                        channel: { summary: 'The PagerDuty website or APIs' },
                        content: 'Firefighters are on the scene.',
                        created_at: '2013-03-06T15:28:51-05:00',
                        updated_at: '2023-10-01T12:00:00-05:00',
                      },
                      {
                        id: 'PCQC25',
                        user: {
                          id: 'PXPGF42',
                          type: 'bot_user_reference',
                          summary: 'A Global Event Rule',
                          self: 'https://api.pagerduty.com/users/PXPGF42',
                          html_url:
                            'https://subdomain.pagerduty.com/event-rules/global/0e84de00-9511-4380-9f4f-a7b568bb49a0/rules/14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                        },
                        channel: {
                          id: '14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                          type: 'event_rule_reference',
                          summary: 'A Global Event Rule',
                          self: 'https://api.pagerduty.com/rulesets/0e84de00-9511-4380-9f4f-a7b568bb49a0/rules/14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                          html_url:
                            'https://subdomain.pagerduty.com/event-rules/global/0e84de00-9511-4380-9f4f-a7b568bb49a0/rules/14e56445-ebab-4dd0-ba9d-fc28a41b7e7b',
                        },
                        content: 'Initial alert information indicates a 1-alarm fire',
                        created_at: '2013-03-06T15:28:42-05:00',
                        updated_at: '2023-10-01T12:00:00-05:00',
                      },
                    ],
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/notes',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'createIncidentNote',
      description:
        'Create a new note for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nA maximum of 2000 notes can be added to an incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      summary: 'Create a note on an incident',
      responses: {
        '200': {
          description: 'The new note.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ note: IncidentNoteSchema })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    note: {
                      id: 'PWL7QXS',
                      user: {
                        id: 'PXPGF42',
                        type: 'user_reference',
                        summary: 'Earline Greenholt',
                        self: 'https://api.pagerduty.com/users/PXPGF42',
                        html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                      },
                      channel: { summary: 'The PagerDuty website or APIs' },
                      content: 'Firefighters are on the scene.',
                      created_at: '2013-03-06T15:28:51-05:00',
                      updated_at: '2023-10-01T12:00:00-05:00',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          from: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          note: Schema.Struct({
            content: Schema.String.annotate({ description: 'The note content' }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/notes/:note_id',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'updateIncidentNote',
      description:
        'Update an existing note for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      summary: 'Update a note on an incident',
      responses: {
        '200': {
          description: 'The updated note.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ note: IncidentNoteSchema })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    note: {
                      id: 'PWL7QXS',
                      user: {
                        id: 'PXPGF42',
                        type: 'user_reference',
                        summary: 'Earline Greenholt',
                        self: 'https://api.pagerduty.com/users/PXPGF42',
                        html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                      },
                      channel: { summary: 'The PagerDuty website or APIs' },
                      content: 'Firefighters are on the scene. Update 1.',
                      created_at: '2013-03-06T15:28:51-05:00',
                      updated_at: '2025-01-10T12:00:00-05:00',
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, note_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          from: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          note: Schema.Struct({
            content: Schema.String.annotate({ description: 'The note content' }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/:id/notes/:note_id',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'deleteIncidentNote',
      description:
        'Delete an existing note for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      summary: 'Delete a note on an incident',
      responses: {
        '204': { description: 'Note deleted successfully.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, note_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/outlier_incident',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'getOutlierIncident',
      description:
        'Gets Outlier Incident information for a given Incident on its Service.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#outlier-incident)\n\nScoped OAuth requires: `incidents.read`\n',
      summary: 'Get Outlier Incident',
      responses: {
        '200': {
          description:
            'Outlier Incident information calculated over the same Service as the given Incident.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    outlier_incident: Schema.optionalKey(
                      Schema.Struct({
                        incident: Schema.optionalKey(IncidentSchema),
                        incident_template: Schema.optionalKey(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
                            cluster_id: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The cluster the Incident Template pattern belongs to',
                                readOnly: true,
                              }),
                            ),
                            mined_text: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The Incident Template mined pattern text',
                                readOnly: true,
                              }),
                            ),
                          }),
                        ),
                      }).annotate({
                        description:
                          'Outlier Incident information calculated over the same Service as the given Incident.',
                      }),
                    ),
                  }).annotate({ description: '' }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    outlier_incident: {
                      incident: {
                        id: 'PR2P3RW',
                        created_at: '2020-11-18T13:08:14Z',
                        self: 'https://api.pagerduty.com/incidents/PR2P3RW',
                        title:
                          '[LINUX]Used disk space is more than 5 GB on volume /var/log : PROBLEM for ce51323',
                        occurrence: {
                          count: 10,
                          frequency: 0.04,
                          category: 'rare',
                          since: '2020-09-23T13:08:14Z',
                          until: '2021-01-18T13:08:14Z',
                        },
                      },
                      incident_template: {
                        id: 'PX3P1PX',
                        cluster_id: 'P2B3X5',
                        mined_text:
                          '[LINUX]Used disk space is more than <MEASUREMENT> on volume <*> : PROBLEM for <*>',
                      },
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
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'additional_details[]': Schema.optionalKey(Schema.Literal('incident')),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/past_incidents',
    describeRoute({
      summary: 'Get Past Incidents',
      tags: ['Incidents'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    past_incidents: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          incident: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The globally unique identifier of the incident',
                                }),
                              ),
                              created_at: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The date/time the incident was first triggered',
                                }),
                              ),
                              self: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The URL at which the object is accessible',
                                }),
                              ),
                              title: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The description of the nature, symptoms, cause, or effect of the incident',
                                }),
                              ),
                            }).annotate({ description: 'Incident model reference' }),
                          ),
                          score: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'The computed similarity score associated with the incident and parent incident ',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Aggregate of past incidents' }),
                    ),
                    total: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'The total number of Past Incidents if the total parameter was set in the request',
                      }),
                    ),
                    limit: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The maximum number of Incidents requested',
                      }),
                    ),
                  }).annotate({ description: '' }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    past_incidents: [
                      {
                        incident: {
                          id: 'PFBE9I2',
                          created_at: '2020-11-04T16:08:15Z',
                          self: 'https://api.pagerduty.com/incidents/PFBE9I2',
                          title: 'Things are so broken!',
                        },
                        score: 46.8249,
                      },
                      {
                        incident: {
                          id: 'P1J6V6M',
                          created_at: '2020-10-22T17:18:14Z',
                          self: 'https://api.pagerduty.com/incidents/P1J6V6M',
                          title: 'Things are so broken!',
                        },
                        score: 46.8249,
                      },
                      {
                        incident: {
                          id: 'P6HPX5N',
                          created_at: '2020-10-06T22:01:13Z',
                          self: 'https://api.pagerduty.com/incidents/P6HPX5N',
                          title: 'You forgot to feed the cat!',
                        },
                        score: 0,
                      },
                    ],
                    total: 3,
                    limit: 5,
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
      operationId: 'getPastIncidents',
      description:
        'Past Incidents returns Incidents within the past 6 months that have similar metadata and were generated on the same Service as the parent Incident. By default, 5 Past Incidents are returned. Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#past_incidents)\n\nScoped OAuth requires: `incidents.read`\n',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(999),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
          total: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/related_change_events',
    describeRoute({
      tags: ['Change Events'],
      operationId: 'listIncidentRelatedChangeEvents',
      description:
        'List related Change Events for an Incident, as well as the reason these changes are correlated with the incident.\n\nChange events represent service changes such as deploys, build completion, and configuration changes, providing information that is critical during incident triage or hypercare. For more information on change events, see [Change Events](https://support.pagerduty.com/docs/change-events).\n\nThe Change Correlation feature provides incident responders with recent change events that are most relevant to that incident. Change Correlation informs the responder why a particular change event was surfaced and correlated to an incident based on three key factors which include time, related service, or intelligence (machine learning).\n\nScoped OAuth requires: `incidents.read`\n',
      summary: 'List related Change Events for an Incident',
      responses: {
        '200': {
          description: 'The array of Change Events returned by the query.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    change_events: Schema.optionalKey(
                      Schema.Array(
                        (() => {
                          const M0 = ChangeEventSchema
                          const M1 = Schema.Struct({
                            correlation_reason: Schema.optionalKey(
                              Schema.Struct({
                                reason: Schema.optionalKey(
                                  Schema.Literals([
                                    'most_recent',
                                    'related_service',
                                    'intelligent',
                                  ]).annotate({
                                    description:
                                      'The reason a change event was determined to be related to the given incident.',
                                    readOnly: true,
                                  }),
                                ),
                              }),
                            ),
                          })
                          const isAll = (
                            input: unknown,
                          ): input is typeof M0.Type & typeof M1.Type =>
                            Schema.is(M0)(input) && Schema.is(M1)(input)
                          return Schema.Unknown.pipe(
                            Schema.decodeTo(Schema.declare(isAll), {
                              decode: SchemaGetter.transformEffect((input) =>
                                Effect.all([
                                  Schema.decodeUnknownEffect(M0)(input),
                                  Schema.decodeUnknownEffect(M1)(input),
                                ]).pipe(
                                  Effect.mapError((error) => error.issue),
                                  Effect.flatMap((values) => {
                                    const merged = values.every(
                                      (value) =>
                                        typeof value === 'object' &&
                                        value !== null &&
                                        !Array.isArray(value),
                                    )
                                      ? Object.assign({}, ...values)
                                      : values[0]
                                    return isAll(merged)
                                      ? Effect.succeed(merged)
                                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                  }),
                                ),
                              ),
                              encode: SchemaGetter.passthrough({ strict: false }),
                            }),
                          )
                        })(),
                      ),
                    ),
                  }),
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
                        correlation_reason: { reason: 'most_recent' },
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
                        correlation_reason: { reason: 'related_service' },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/related_incidents',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'getRelatedIncidents',
      description:
        'Returns the 20 most recent Related Incidents that are impacting other Responders and Services. Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#related_incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      summary: 'Get Related Incidents',
      responses: {
        '200': {
          description: 'A list of Related Incidents and their relationships.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    related_incidents: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          incident: Schema.optionalKey(IncidentSchema),
                          relationships: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                type: Schema.optionalKey(
                                  Schema.Literals([
                                    'machine_learning_inferred',
                                    'service_dependency',
                                  ]).annotate({
                                    description:
                                      'The type of relationship. A relationship outlines the reason why two Incidents are considered related.',
                                  }),
                                ),
                                metadata: Schema.optionalKey(
                                  Schema.Union([
                                    RelatedIncidentMachineLearningRelationshipSchema,
                                    RelatedIncidentServiceDependencyRelationshipSchema,
                                  ]),
                                ),
                              }),
                            ).annotate({
                              description:
                                'A list of reasons for why the Incident is considered related.',
                            }),
                          ),
                        }),
                      ).annotate({
                        description: 'A list of Related Incidents and their relationships.',
                      }),
                    ),
                  }).annotate({ description: '' }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    related_incidents: [
                      {
                        incident: {
                          id: 'PR2P3RW',
                          created_at: '2020-11-18T13:08:14Z',
                          self: 'https://api.pagerduty.com/incidents/PR2P3RW',
                          title: 'The server is on fire.',
                        },
                        relationships: [
                          {
                            type: 'machine_learning_inferred',
                            metadata: {
                              grouping_classification: 'similar_contents',
                              user_feedback: {
                                positive_feedback_count: 12,
                                negative_feedback_count: 3,
                              },
                            },
                          },
                          {
                            type: 'service_dependency',
                            metadata: {
                              dependent_services: {
                                id: 'P1L1YEE',
                                type: 'business_service_reference',
                                self: 'https://api.pagerduty.com/business_services/P1L1YEE',
                              },
                              supporting_services: {
                                id: 'PNGCNV2',
                                type: 'technical_service_reference',
                                self: 'https://api.pagerduty.com/services/PNGCNV2',
                              },
                            },
                          },
                        ],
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
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'additional_details[]': Schema.optionalKey(Schema.Literal('incident')) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/responder_requests',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'createIncidentResponderRequest',
      description:
        'Send a new responder request for the specified incident. This endpoint requires the account to have access to the [responder requests](https://support.pagerduty.com/main/docs/add-responders) feature.\n\n**Account Ability Requirement**: The account must have the `coordinated_responding` ability. Returns 402 Payment Required if the ability is missing. You can use the [List Abilities API](openapiv3.json/paths/~1abilities/get) to check account abilities.\n\nA user or an escalation policy can be requested. The responder targets will be notified via their high urgency notification rules, until the target user has either accepted or declined the request.\nPrevious responder requests for a given target can be cancelled (preventing them from further notifying or escalating), with the [Cancel Responder Requests](openapiv3.json/paths/~1incidents~1{id}~1responder_requests~1cancel/put) endpoint.\n\nScoped OAuth requires: `incidents.write`\n',
      summary: 'Create a responder request for an incident',
      responses: {
        '200': {
          description: 'The new responder request for the given incident.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ responder_request: ResponderRequestSchema }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    responder_request: {
                      incident: {
                        id: 'PXP12GZ',
                        type: 'incident_reference',
                        summary: 'Ongoing Incident in Mailroom',
                        self: 'https://api.pagerduty.com/incidents/PXP12GZ',
                        html_url: 'https://subdomain.pagerduty.com/incidents/PXP12GZ',
                      },
                      requester: {
                        id: 'P09TT3C',
                        type: 'user_reference',
                        summary: 'Jane Doe',
                        self: 'https://api.pagerduty.com/users/P09TT3C',
                        html_url: 'https://subdomain.pagerduty.com/users/P09TT3C',
                      },
                      requested_at: '2018-08-16T14:55:17-07:00',
                      message: 'Please help with issue - join bridge at +1(234)-567-8910',
                      responder_request_targets: [
                        {
                          responder_request_target: {
                            type: 'user',
                            id: 'PL7A2O4',
                            incidents_responders: [
                              {
                                state: 'pending',
                                user: {
                                  id: 'PL7A2O4',
                                  type: 'user_reference',
                                  summary: 'Lee Turner',
                                  self: 'https://api.pagerduty.com/users/PL7A2O4',
                                  html_url: 'https://subdomain.pagerduty.com/users/PL7A2O4',
                                  avatar_url:
                                    'https://pd-static-assets.pagerduty.com/users/blank-avatar.png',
                                },
                                incident: {
                                  id: 'PXP12GZ',
                                  type: 'incident_reference',
                                  summary: 'Ongoing Incident in Mailroom',
                                  self: 'https://api.pagerduty.com/incidents/PXP12GZ',
                                  html_url: 'https://subdomain.pagerduty.com/incidents/PXP12GZ',
                                },
                                updated_at: '2018-08-09T14:40:48-07:00',
                                message: 'Please help with issue - join bridge at +1(234)-567-8910',
                                requester: {
                                  id: 'P09TT3C',
                                  type: 'user_reference',
                                  summary: 'Jane Doe',
                                  self: 'https://api.pagerduty.com/users/P09TT3C',
                                  html_url: 'https://subdomain.pagerduty.com/users/P09TT3C',
                                  avatar_url:
                                    'https://pd-static-assets.pagerduty.com/users/blank-avatar.png',
                                },
                                requested_at: '2018-08-09T21:40:49Z',
                              },
                            ],
                          },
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
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requester_id: Schema.String.annotate({ description: 'The user id of the requester.' }),
          message: Schema.String.annotate({
            description: 'The message sent with the responder request.',
          }),
          responder_request_targets: Schema.Unknown.annotate({
            description: 'The array of targets the responder request is sent to.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/responder_requests/cancel',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'cancelIncidentResponderRequest',
      description:
        'Cancel pending responder requests for the specified incident.\n\nThis endpoint allows you to cancel responder requests for specified targets that are in a pending state. Only responders who have not yet joined or declined can be cancelled. This endpoint requires the account to have access to the [responder requests](https://support.pagerduty.com/main/docs/add-responders) feature.\n\n**Account Ability Requirement**: The account must have the `coordinated_responding` ability. Returns 402 Payment Required if the ability is missing. You can use the [List Abilities API](openapiv3.json/paths/~1abilities/get) to check account abilities.\n\n**State Constraints**: Only responders in the `pending` state can be cancelled. Responders who have already `joined` or `declined` are not affected (the result will indicate their current state).\n\n**User vs Escalation Policy Behavior**:\n- **Users**: Direct cancellation, updates state to `user_cancelled`, stops notifications\n- **Escalation Policies**: Stops the escalation process, updates state of all pending users from that escalation policy to `user_cancelled` and stops notifications\n\n**Result Values**:\n- `cancelled`: Successfully cancelled\n- `joined`: User already joined (not cancelled)\n- `declined`: User already declined (not cancelled)\n- `not_found`: Target not found or not part of any responder request\n\nScoped OAuth requires: `incidents.write`\n',
      summary: 'Cancel responder requests for an incident',
      responses: {
        '200': {
          description: 'The result of cancelling responder requests for the given incident.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    responder_request_targets: Schema.Array(
                      Schema.Struct({
                        type: Schema.Literals([
                          'user_reference',
                          'escalation_policy_reference',
                        ]).annotate({
                          description: 'The type of target (either a user or an escalation policy)',
                        }),
                        id: Schema.String.annotate({
                          description: 'The id of the user or escalation policy',
                        }),
                        result: Schema.Literals([
                          'cancelled',
                          'joined',
                          'declined',
                          'not_found',
                        ]).annotate({ description: 'The result of the cancellation attempt' }),
                      }),
                    ).annotate({
                      description: 'The array of targets with their cancellation results.',
                    }),
                  }),
                ),
              ),
              examples: {
                all_cancelled: {
                  summary: 'All Targets Cancelled',
                  value: {
                    responder_request_targets: [
                      { type: 'user_reference', id: 'PJ25ZYX', result: 'cancelled' },
                      { type: 'escalation_policy_reference', id: 'PEP12AB', result: 'cancelled' },
                    ],
                  },
                },
                mixed_results: {
                  summary: 'Mixed Results',
                  value: {
                    responder_request_targets: [
                      { type: 'user_reference', id: 'PJ25ZYX', result: 'cancelled' },
                      { type: 'user_reference', id: 'PL7A2O4', result: 'joined' },
                      { type: 'user_reference', id: 'PABC123', result: 'not_found' },
                    ],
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
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requester_id: Schema.String.annotate({ description: 'The user id of the requester.' }),
          responder_request_targets: Schema.Array(
            Schema.Struct({
              type: Schema.Literals(['user_reference', 'escalation_policy_reference']).annotate({
                description: 'The type of target (either a user or an escalation policy)',
              }),
              id: Schema.String.annotate({
                description: 'The id of the user or escalation policy',
              }),
            }),
          ).annotate({ description: 'The array of targets to cancel.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/reviews',
    describeRoute({
      tags: ['Post-Incident Reviews'],
      operationId: 'listIncidentReviews',
      description:
        'List the Post-Incident Reviews on the account, newest first by creation time.\n\nOnly Post-Incident Reviews on Incidents the caller can see are returned. Each entry is a summary; fetch the Post-Incident Review by its Incident to get its sections.\n\nThis endpoint uses cursor pagination. Omit `cursor` for the first page, then pass the `next_cursor` from the previous response until it is `null`.\n\nScoped OAuth requires: `incident_reviews.read`\n',
      summary: 'List Post-Incident Reviews',
      responses: {
        '200': {
          description: 'A page of Post-Incident Reviews on the account.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    incident_reviews: Schema.Array(IncidentReviewListItemSchema),
                    limit: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of results per page requested.',
                      }),
                    ),
                    more: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether more Post-Incident Reviews exist after this page.',
                      }),
                    ),
                    next_cursor: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incident_reviews: [
                      {
                        id: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJA',
                        incident_id: 'P1234ABC',
                        title: 'Database outage review',
                        status: 'completed',
                        action_item_count: 5,
                        completed_action_item_count: 3,
                        created_at: '2026-09-01T20:00:00Z',
                        updated_at: '2026-09-02T14:30:00Z',
                        completed_at: '2026-09-02T14:30:00Z',
                      },
                    ],
                    limit: 25,
                    more: false,
                    next_cursor: null,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          cursor: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['started', 'in_review', 'completed']))),
            ),
          ),
          status_not: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['started', 'in_review', 'completed']))),
            ),
          ),
          status_not_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          created_since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          has_open_action_items: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/reviews/action_items',
    describeRoute({
      tags: ['Post-Incident Reviews'],
      operationId: 'listAccountIncidentReviewActionItems',
      description:
        "List the action items across every Post-Incident Review on the account, oldest first by creation time.\n\nOnly action items on Post-Incident Reviews the caller can see are returned. Each action item's `incident_id` identifies the Post-Incident Review it belongs to.\n\nThis endpoint uses cursor pagination. Omit `cursor` for the first page, then pass the `next_cursor` from the previous response until it is `null`.\n\nScoped OAuth requires: `incident_reviews.read`\n",
      summary: 'List action items across all Post-Incident Reviews',
      responses: {
        '200': {
          description: "A page of action items across the account's Post-Incident Reviews.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action_items: Schema.Array(IncidentReviewActionItemSchema),
                    limit: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of results per page requested.',
                      }),
                    ),
                    more: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether more action items exist after this page.',
                      }),
                    ),
                    next_cursor: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    action_items: [
                      {
                        id: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJA',
                        incident_id: 'P1234ABC',
                        name: 'Update runbook',
                        description: 'Add failover steps to the runbook',
                        status: 'incomplete',
                        priority: 'high',
                        assignee: 'PABC123',
                        due_at: '2026-09-15T17:00:00Z',
                        type: 'Jira',
                        external_url: 'https://example.atlassian.net/browse/PROJ-123',
                        ai_generated: false,
                        created_by: 'PUSER123',
                        created_at: '2026-09-01T20:00:00Z',
                        completed_at: null,
                      },
                    ],
                    limit: 25,
                    more: false,
                    next_cursor: null,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          cursor: Schema.optionalKey(Schema.String),
          assignee: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          assignee_not: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          assignee_not_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          status_not: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          status_not_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          created_since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/review',
    describeRoute({
      tags: ['Post-Incident Reviews'],
      operationId: 'getIncidentReview',
      description:
        'Get the Post-Incident Review for the specified Incident.\n\nA Post-Incident Review is a structured, post-resolution record of what happened during an Incident. Each Incident has at most one Post-Incident Review.\n\nReturns `404` if the Incident has no Post-Incident Review, or if the caller cannot see it.\n\nScoped OAuth requires: `incident_reviews.read`\n',
      summary: 'Get a Post-Incident Review',
      responses: {
        '200': {
          description: 'The Post-Incident Review for the specified Incident.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ incident_review: IncidentReviewSchema })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incident_review: {
                      id: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJA',
                      incident_id: 'P1234ABC',
                      title: 'Database outage review',
                      status: 'started',
                      sections: [
                        {
                          title: 'Summary',
                          content: '{"type":"doc","content":[]}',
                          priority: 0,
                          required: true,
                          completed_at: null,
                        },
                        {
                          title: 'What happened',
                          content: null,
                          priority: 1,
                          required: false,
                          completed_at: null,
                        },
                      ],
                      generation_status: 'idle',
                      ai_generated: false,
                      template_id: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJA',
                      has_events: true,
                      action_item_count: 5,
                      completed_action_item_count: 3,
                      created_by: 'PUSER123',
                      created_at: '2026-09-01T20:00:00Z',
                      updated_at: '2026-09-01T21:02:00Z',
                      completed_at: null,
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/review',
    describeRoute({
      tags: ['Post-Incident Reviews'],
      operationId: 'updateIncidentReview',
      description:
        'Update the Post-Incident Review for the specified Incident.\n\nThis is a partial update: an omitted field leaves the current value unchanged.\n\nMoving `status` to `completed` is rejected with `409` while any required section is still unfilled.\n\nOn accounts where completed Post-Incident Reviews are read-only, any other change to a `completed` Post-Incident Review is rejected with `409` until it is reopened by setting `status` to another value. Completing or reopening a Post-Incident Review requires permission to complete it, or the request is rejected with `403`.\n\n`409` is also returned if the Post-Incident Review is locked, or if it uses a format this version of the API cannot edit.\n\nScoped OAuth requires: `incident_reviews.write`\n',
      summary: 'Update a Post-Incident Review',
      responses: {
        '200': {
          description: 'The Post-Incident Review updated.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ incident_review: IncidentReviewSchema })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incident_review: {
                      id: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJA',
                      incident_id: 'P1234ABC',
                      title: 'Database outage review',
                      status: 'completed',
                      sections: [
                        {
                          title: 'Summary',
                          content: '{"type":"doc","content":[]}',
                          priority: 0,
                          required: true,
                          completed_at: '2026-09-02T14:30:00Z',
                        },
                      ],
                      generation_status: 'idle',
                      ai_generated: false,
                      template_id: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJA',
                      has_events: true,
                      action_item_count: 5,
                      completed_action_item_count: 5,
                      created_by: 'PUSER123',
                      created_at: '2026-09-01T20:00:00Z',
                      updated_at: '2026-09-02T14:30:00Z',
                      completed_at: '2026-09-02T14:30:00Z',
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
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The updated title of the Post-Incident Review.' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['started', 'in_review', 'completed']).annotate({
              description: 'The updated status of the Post-Incident Review.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/review',
    describeRoute({
      tags: ['Post-Incident Reviews'],
      operationId: 'createIncidentReview',
      description:
        "Create a Post-Incident Review for the specified Incident.\n\nAn Incident can have at most one Post-Incident Review, so this returns `400` if the Incident already has one. A caller that wants create-or-fetch behaviour should fall back to `GET` on failure.\n\nThe new Post-Incident Review follows the account's default template, which determines its sections.\n\nWhen called with a User API token, the caller owns the new Post-Incident Review. An account API key may name an owner with `owner_user_id`.\n\nReturns `400` if `owner_user_id` is not a User on the account, or if a User API token names someone other than the caller.\n\nScoped OAuth requires: `incident_reviews.write`\n",
      summary: 'Create a Post-Incident Review',
      responses: {
        '201': {
          description: 'The Post-Incident Review created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ incident_review: IncidentReviewSchema })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incident_review: {
                      id: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJA',
                      incident_id: 'P1234ABC',
                      title: 'Database outage review',
                      status: 'started',
                      sections: [
                        {
                          title: 'Summary',
                          content: null,
                          priority: 0,
                          required: true,
                          completed_at: null,
                        },
                      ],
                      generation_status: 'idle',
                      ai_generated: false,
                      template_id: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJA',
                      has_events: false,
                      action_item_count: 0,
                      completed_action_item_count: 0,
                      created_by: 'PUSER123',
                      created_at: '2026-09-01T20:00:00Z',
                      updated_at: '2026-09-01T20:00:00Z',
                      completed_at: null,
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The title of the Post-Incident Review.' }),
          owner_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the User who should own the Post-Incident Review. Only for account API keys, whose Post-Incident Reviews would otherwise have no owner; with a User API token the caller is the owner, and naming anyone else is rejected with `400`. The User must belong to the account. Ignored unless the account has per-review permissions.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/review/action_items',
    describeRoute({
      tags: ['Post-Incident Reviews'],
      operationId: 'listIncidentReviewActionItems',
      description:
        'List the action items on the Post-Incident Review for the specified Incident, oldest first by creation time.\n\nReturns an empty list for a Post-Incident Review that has no action items, and `404` when the Incident has no Post-Incident Review, or if the caller cannot see it.\n\nThis endpoint uses cursor pagination. Omit `cursor` for the first page, then pass the `next_cursor` from the previous response until it is `null`.\n\nScoped OAuth requires: `incident_reviews.read`\n',
      summary: 'List action items for a Post-Incident Review',
      responses: {
        '200': {
          description: 'An array of action items on the Post-Incident Review.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action_items: Schema.Array(IncidentReviewActionItemSchema),
                    limit: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of results per page requested.',
                      }),
                    ),
                    more: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether more action items exist after this page.',
                      }),
                    ),
                    next_cursor: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    action_items: [
                      {
                        id: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJA',
                        incident_id: 'P1234ABC',
                        name: 'Update runbook',
                        description: 'Add failover steps to the runbook',
                        status: 'incomplete',
                        priority: 'high',
                        assignee: 'PABC123',
                        due_at: '2026-09-15T17:00:00Z',
                        type: 'Jira',
                        external_url: 'https://example.atlassian.net/browse/PROJ-123',
                        ai_generated: false,
                        created_by: 'PUSER123',
                        created_at: '2026-09-01T20:00:00Z',
                        completed_at: null,
                      },
                    ],
                    limit: 25,
                    more: false,
                    next_cursor: null,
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/review/markers',
    describeRoute({
      tags: ['Post-Incident Reviews'],
      operationId: 'createIncidentReviewMarker',
      description:
        'Add a marker to the timeline of the Post-Incident Review for the specified Incident.\n\nA marker highlights a point of interest on the timeline. Each entry in `notes` is added as its own event attached to the new marker.\n\nReturns `404` when the Incident has no Post-Incident Review, or if the caller cannot see it, and `409` when the Post-Incident Review is `completed` and must be reopened first.\n\n`409` is also returned if the Post-Incident Review is locked, or if it uses a format this version of the API cannot edit.\n\nScoped OAuth requires: `incident_reviews.write`\n',
      summary: 'Add a marker to a Post-Incident Review timeline',
      responses: {
        '201': {
          description: 'The marker created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ marker: IncidentReviewMarkerSchema })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    marker: {
                      id: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJA',
                      incident_review_id: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJA',
                      type: 'Key Moment',
                      title: 'Customer-reported timeline update',
                      events: [
                        {
                          id: 'AGOBAMKTT5Z3RO7CR7T2ZGSMJB',
                          body: 'Customer confirmed impact started at 10:42 UTC',
                          created_at: '2026-09-01T20:00:00Z',
                        },
                      ],
                      created_at: '2026-09-01T20:00:00Z',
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
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The title of the marker.' }),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of an existing marker type. Defaults to `Key Moment` if omitted.',
            }),
          ),
          notes: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'One or more notes to attach to the marker as supporting evidence. Each note becomes its own event on the marker.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/scribe_transcripts',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'getIncidentScribeTranscripts',
      description:
        'Get download links for the Scribe transcripts of the specified incident. Only Scribes that have completed are returned; a Scribe that is still in progress does not appear in the response.\n\nEach entry contains a presigned `download_url` for a single transcript format, selected with the `format` query parameter (`enhanced` by default, or `raw`). \n\nThe `download_url` is time-limited and expires after one hour, so request a new one if it has expired. `download_url` is `null` when the transcript is not available for the requested format.\n\nScoped OAuth requires: `incidents.read`\n',
      summary: 'Get Scribe transcripts for an incident',
      responses: {
        '200': {
          description: 'The completed Scribe transcripts for the specified incident.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    scribe_transcripts: Schema.Array(
                      Schema.Struct({
                        scribe_id: Schema.String.annotate({ description: 'The ID of the Scribe.' }),
                        format: Schema.Literals(['enhanced', 'raw']).annotate({
                          description: 'The transcript format that `download_url` corresponds to.',
                        }),
                        started_at: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'The time the Scribe started.' }),
                        ),
                        ended_at: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ).annotate({ description: 'The time the Scribe ended.' }),
                        ),
                        download_url: Schema.NullOr(Schema.String).annotate({
                          description:
                            'A presigned URL to download the transcript. Expires after one hour. `null` if the transcript is not available.',
                        }),
                      }),
                    ).annotate({
                      description: 'The Scribe transcripts associated with the incident.',
                    }),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    scribe_transcripts: [
                      {
                        format: 'enhanced',
                        started_at: '2026-09-28T09:22:57.896Z',
                        scribe_id: 'AGQOOUXTMR3TPA3ULKC7KHPZCQ',
                        ended_at: '2026-09-28T09:24:50.097Z',
                        download_url:
                          'https://s3.us-west-2.amazonaws.com/example-bucket/AGQOOUXTMR3TPA3ULKC7KHPZCQ_enhanced_transcript.json?X-Amz-Expires=3600&X-Amz-Signature=EXAMPLE',
                      },
                    ],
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['enhanced', 'raw']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('enhanced')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/snooze',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'createIncidentSnooze',
      description:
        'Snooze an incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      summary: 'Snooze an incident',
      responses: {
        '201': {
          description: 'The incident that was successfully snoozed.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ incident: IncidentSchema })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incident: {
                      id: 'PT4KHLK',
                      type: 'incident',
                      summary: '[#1234] The server is on fire.',
                      self: 'https://api.pagerduty.com/incidents/PT4KHLK',
                      html_url: 'https://subdomain.pagerduty.com/incidents/PT4KHLK',
                      incident_number: 1234,
                      created_at: '2015-10-06T21:30:42Z',
                      updated_at: '2015-10-06T21:40:23Z',
                      status: 'resolved',
                      pending_actions: [
                        { type: 'unacknowledge', at: '2015-11-10T01:02:52Z' },
                        { type: 'resolve', at: '2015-11-10T04:31:52Z' },
                      ],
                      incident_key: 'baf7cf21b1da41b4b0221008339ff357',
                      service: {
                        id: 'PIJ90N7',
                        type: 'service_reference',
                        summary: 'My Mail Service',
                        self: 'https://api.pagerduty.com/services/PIJ90N7',
                        html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                      },
                      assigned_via: 'escalation_policy',
                      assignments: [
                        {
                          at: '2015-11-10T00:31:52Z',
                          assignee: {
                            id: 'PXPGF42',
                            type: 'user_reference',
                            summary: 'Earline Greenholt',
                            self: 'https://api.pagerduty.com/users/PXPGF42',
                            html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                          },
                        },
                      ],
                      acknowledgements: [
                        {
                          at: '2015-11-10T00:32:52Z',
                          acknowledger: {
                            id: 'PXPGF42',
                            type: 'user_reference',
                            summary: 'Earline Greenholt',
                            self: 'https://api.pagerduty.com/users/PXPGF42',
                            html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                          },
                        },
                      ],
                      resolved_at: '2015-10-06T21:38:23Z',
                      last_status_change_at: '2015-10-06T21:38:23Z',
                      last_status_change_by: {
                        id: 'PXPGF42',
                        type: 'user_reference',
                        summary: 'Earline Greenholt',
                        self: 'https://api.pagerduty.com/users/PXPGF42',
                        html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                      },
                      first_trigger_log_entry: {
                        id: 'Q02JTSNZWHSEKV',
                        type: 'trigger_log_entry_reference',
                        summary: 'Triggered through the API',
                        self: 'https://api.pagerduty.com/log_entries/Q02JTSNZWHSEKV?incident_id=PT4KHLK',
                        html_url:
                          'https://subdomain.pagerduty.com/incidents/PT4KHLK/log_entries/Q02JTSNZWHSEKV',
                      },
                      incident_type: { name: 'incident_default' },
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
                      urgency: 'high',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          from: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          duration: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(604800),
          ).annotate({
            description:
              'The number of seconds to snooze the incident for. After this number of seconds has elapsed, the incident will return to the "triggered" state.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/status_updates',
    describeRoute({
      tags: ['Incidents'],
      operationId: 'createIncidentStatusUpdate',
      description:
        'Create a new status update for the specified incident. Optionally pass `subject` and `html_message` properties in the request body to override the email notification that gets sent.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      summary: 'Create a status update on an incident',
      responses: {
        '200': {
          description: 'The new status update for the specified incident.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ status_update: StatusUpdateSchema })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    status_update: {
                      id: 'PWL7QXS',
                      message: 'The server fire is spreading.',
                      sender: {
                        id: 'PXPGF42',
                        type: 'user_reference',
                        summary: 'Earline Greenholt',
                        self: 'https://api.pagerduty.com/users/PXPGF42',
                        html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                      },
                      created_at: '2013-03-06T15:28:51-05:00',
                      html_message: '<h1>Server is still on fire</h1>',
                      subject: 'Server Fire Update',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          from: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.String.annotate({
            description: 'The message to be posted as a status update.',
          }),
          subject: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The subject to be sent for the custom html email status update. Required if sending custom html email.',
            }),
          ),
          html_message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The html content to be sent for the custom html email status update. Required if sending custom html email.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/status_updates/subscribers',
    describeRoute({
      summary: 'List Notification Subscribers',
      tags: ['Incidents'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({
                      subscribers: Schema.optionalKey(
                        Schema.Array(NotificationSubscriberWithContextSchema),
                      ),
                    })
                    const M2 = Schema.Struct({
                      account_id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The ID of the account belonging to the subscriber entity',
                        }),
                      ),
                    })
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    limit: 100,
                    more: false,
                    offset: 0,
                    subscribers: [
                      {
                        subscriber_id: 'PD1234',
                        subscriber_type: 'user',
                        has_indirect_subscription: false,
                        subscribed_via: null,
                      },
                      {
                        subscriber_id: 'PD1234',
                        subscriber_type: 'team',
                        has_indirect_subscription: true,
                        subscribed_via: [{ id: 'PD1234', type: 'business_service' }],
                      },
                    ],
                    account_id: 'PD1234',
                    total: 2,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
        '429': TooManyRequestsResponse,
      },
      operationId: 'getIncidentNotificationSubscribers',
      description:
        'Retrieve a list of Notification Subscribers on the Incident.\n\n<!-- theme: warning -->\n> Users must be added through `POST /incident/{id}/status_updates/subscribers` to be returned from this endpoint.\nScoped OAuth requires: `subscribers.read`\n',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/status_updates/subscribers',
    describeRoute({
      summary: 'Add Notification Subscribers',
      operationId: 'createIncidentNotificationSubscribers',
      tags: ['Incidents'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    subscriptions: Schema.optionalKey(
                      Schema.Array(NotificationSubscriptionWithContextSchema),
                    ),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    subscriptions: [
                      {
                        account_id: 'PD1234',
                        subscribable_id: 'PD1234',
                        subscribable_type: 'incident',
                        subscriber_id: 'PD1234',
                        subscriber_type: 'user',
                        result: 'success',
                      },
                      {
                        account_id: 'PD1234',
                        subscribable_id: 'PD1234',
                        subscribable_type: 'incident',
                        subscriber_id: 'PD1234',
                        subscriber_type: 'team',
                        result: 'duplicate',
                      },
                      {
                        account_id: 'PD1234',
                        subscribable_id: 'PD1235',
                        subscribable_type: 'incident',
                        subscriber_id: 'PD1234',
                        subscriber_type: 'team',
                        result: 'unauthorized',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
      description:
        'Subscribe the given entities to Incident Status Update Notifications.\n\nScoped OAuth requires: `subscribers.write`\n',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscribers: Schema.Array(NotificationSubscriberSchema).check(
            Schema.isMinLength(1),
            Schema.isUnique(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/status_updates/unsubscribe',
    describeRoute({
      summary: 'Remove Notification Subscriber',
      tags: ['Incidents'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    deleted_count: Schema.Number,
                    unauthorized_count: Schema.Number,
                    non_existent_count: Schema.Number,
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: { deleted_count: 1, unauthorized_count: 1, non_existent_count: 0 },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
      operationId: 'removeIncidentNotificationSubscribers',
      description:
        'Unsubscribes the matching Subscribers from Incident Status Update Notifications.\n\nScoped OAuth requires: `subscribers.write`\n',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscribers: Schema.Array(NotificationSubscriberSchema).check(
            Schema.isMinLength(1),
            Schema.isUnique(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types',
    describeRoute({
      tags: ['Incident Types'],
      operationId: 'listIncidentTypes',
      description:
        'List the available incident types\n\nIncident Types are a feature which will allow customers to categorize incidents, such as a security incident, a major incident, or a fraud incident.\nThese can be filtered by enabled or disabled types.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidentType)\n\nScoped OAuth requires: `incident_types.read`\n',
      summary: 'List incident types',
      responses: {
        '200': {
          description:
            'An array of all types for the account. The default incident type will automatically return on this list.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ incident_types: Schema.Array(IncidentTypeSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incident_types: [
                      {
                        type: 'incident_type',
                        name: 'incident_default',
                        id: 'P123456',
                        created_at: '2023-05-31T13:40:47.000Z',
                        updated_at: '2023-07-31T13:40:47.000Z',
                        description: null,
                        display_name: 'Base Incident',
                        enabled: true,
                        parent: null,
                      },
                      {
                        type: 'incident_type',
                        name: 'security',
                        id: 'P567890',
                        created_at: '2023-05-31T13:41:47.000Z',
                        updated_at: '2023-07-31T13:40:47.000Z',
                        description: 'Security related incidents',
                        display_name: 'Security',
                        enabled: true,
                        parent: { id: 'P123456', type: 'incident_type_reference' },
                      },
                    ],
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
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.Literals(['enabled', 'disabled', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('enabled')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/types',
    describeRoute({
      tags: ['Incident Types'],
      operationId: 'createIncidentType',
      description:
        'Create a new incident type.\n\nIncident Types are a feature which will allow customers to categorize incidents, such as a security incident, a major incident, or a fraud incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidentType)\n\nScoped OAuth requires: `incident_types.write`\n',
      summary: 'Create an Incident Type',
      responses: {
        '201': {
          description: 'The incident type object created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ incident_type: IncidentTypeSchema })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incident_type: {
                      enabled: true,
                      id: 'P234567',
                      name: 'fraud_incident',
                      parent: { id: 'P123456', type: 'incident_type_reference' },
                      type: 'incident_type',
                      description: null,
                      created_at: '2023-05-31T13:41:47Z',
                      updated_at: '2023-07-31T13:41:47Z',
                      display_name: 'Fraud Incident',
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
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          incident_type: Schema.Struct({
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'The name of the Incident Type. Usage of the suffix `_default` is prohibited. This cannot be changed once the incident type has been created.',
            }),
            display_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'The display name of the Incident Type. Usage of the prefix `PD`, `PagerDuty`, `Default` is prohibited.',
            }),
            parent_type: Schema.String.annotate({
              description:
                'The parent type of the Incident Type. Either name or id of the parent type can be used.',
            }),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether the Incident Type is enabled. Defaults to true if not provided.',
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'The description of the Incident Type.' }),
            ),
          }).annotate({ description: 'Details of the incident type to be created.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name',
    describeRoute({
      tags: ['Incident Types'],
      operationId: 'getIncidentType',
      description:
        'Get detailed information about a single incident type. Accepts either an incident type id, or an incident type name.\n\nIncident Types are a feature which will allow customers to categorize incidents, such as a security incident, a major incident, or a fraud incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incident)\n\nScoped OAuth requires: `incident_types.read`\n',
      summary: 'Get an Incident Type',
      responses: {
        '200': {
          description: 'The incident type requested.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ incident_type: IncidentTypeSchema })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incident_type: {
                      enabled: true,
                      id: 'P567890',
                      parent: { id: 'P123456', type: 'incident_type_reference' },
                      name: 'major_incident',
                      type: 'incident_type',
                      description: 'Major incidents',
                      created_at: '2023-05-31T13:41:47Z',
                      updated_at: '2023-07-31T13:41:47Z',
                      display_name: 'Major Incident',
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
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type_id_or_name: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/types/:type_id_or_name',
    describeRoute({
      tags: ['Incident Types'],
      operationId: 'updateIncidentType',
      description:
        'Update an Incident Type.\n\nIncident Types are a feature which will allow customers to categorize incidents, such as a security incident, a major incident, or a fraud incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incident)\n\nScoped OAuth requires: `incident_types.write`\n',
      summary: 'Update an Incident Type',
      responses: {
        '200': {
          description: 'The incident type object updated.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ incident_type: IncidentTypeSchema })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incident_type: {
                      name: 'major_incident',
                      id: 'P567890',
                      created_at: '2023-05-31T13:41:47Z',
                      updated_at: '2023-07-31T13:41:47Z',
                      description: 'Major incidents',
                      display_name: 'Major Incident',
                      enabled: true,
                      parent: { id: 'P123456', type: 'incident_type_reference' },
                      type: 'incident_type',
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
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type_id_or_name: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          incident_type: Schema.Struct({
            display_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'The display name of the Incident Type.' }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether the Incident Type is enabled. Defaults to true if not provided.',
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'The description of the Incident Type.' }),
            ),
          }).annotate({ description: 'Details of the incident type to be created.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields',
    describeRoute({
      tags: ['Incident Types'],
      operationId: 'listIncidentTypeCustomFields',
      description:
        'List the custom fields for an incident type.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.read`\n',
      summary: 'List Incident Type Custom Fields',
      responses: {
        '200': {
          description:
            'The custom fields for the incident type requested. Passing in include[]=field_options will return the field options for the custom field.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ fields: Schema.Array(IncidentTypeCustomFieldWithOptionsSchema) }),
                ),
              ),
              examples: {
                simple_example: {
                  summary: 'Response Example - No query parameters',
                  value: {
                    fields: [
                      {
                        enabled: true,
                        id: 'P567890',
                        name: 'incident_commander',
                        type: 'field',
                        self: 'https://api.pagerduty.com/incidents/types/P123456/custom_fields/P567890',
                        description: 'field description',
                        field_type: 'single_value_fixed',
                        data_type: 'string',
                        created_at: '2023-05-31T13:41:47Z',
                        updated_at: '2023-07-31T13:41:47Z',
                        display_name: 'Incident Commander',
                        default_value: 'John Doe',
                        incident_type: 'Security Incident',
                        summary: 'incident_commander',
                      },
                      {
                        enabled: true,
                        id: 'P456789',
                        name: 'due_date',
                        type: 'field',
                        self: 'https://api.pagerduty.com/incidents/types/P123456/custom_fields/P456789',
                        description: 'field description',
                        field_type: 'single_value',
                        data_type: 'string',
                        created_at: '2024-05-31T13:41:47Z',
                        updated_at: '2024-07-31T13:41:47Z',
                        display_name: 'Due Date',
                        default_value: '2025-07-31T13:41:47Z',
                        incident_type: 'Security Incident 2',
                        summary: 'due_date',
                      },
                    ],
                  },
                },
                example_with_field_options: {
                  summary: 'Response Example - Include field options',
                  value: {
                    fields: [
                      {
                        enabled: true,
                        id: 'P567890',
                        name: 'incident_commander',
                        type: 'field',
                        self: 'https://api.pagerduty.com/incidents/types/P123456/custom_fields/P567890',
                        description: 'field description',
                        field_type: 'single_value_fixed',
                        data_type: 'string',
                        created_at: '2023-05-31T13:41:47Z',
                        updated_at: '2023-07-31T13:41:47Z',
                        display_name: 'Incident Commander',
                        default_value: 'John Doe',
                        incident_type: 'Security Incident',
                        summary: 'incident_commander',
                        field_options: [
                          {
                            id: 'PT4KHEE',
                            type: 'field_option',
                            data: { data_type: 'string', value: 'John Doe' },
                            created_at: '2021-06-01T21:30:42Z',
                            updated_at: '2021-06-01T21:30:42Z',
                          },
                          {
                            id: 'P5IYCNZ',
                            type: 'field_option',
                            data: { data_type: 'string', value: 'Jane Smith' },
                            created_at: '2021-06-01T21:30:42Z',
                            updated_at: '2021-06-01T21:30:42Z',
                          },
                        ],
                      },
                      {
                        enabled: true,
                        id: 'P456789',
                        name: 'due_date',
                        type: 'field',
                        self: 'https://api.pagerduty.com/incidents/types/P123456/custom_fields/P456789',
                        description: 'field description',
                        field_type: 'single_value',
                        data_type: 'string',
                        created_at: '2024-05-31T13:41:47Z',
                        updated_at: '2024-07-31T13:41:47Z',
                        display_name: 'Due Date',
                        default_value: '2025-07-31T13:41:47Z',
                        incident_type: 'Security Incident 2',
                        summary: 'due_date',
                      },
                    ],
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
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type_id_or_name: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'include[]': Schema.optionalKey(Schema.Literal('field_options')) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/types/:type_id_or_name/custom_fields',
    describeRoute({
      tags: ['Incident Types'],
      operationId: 'createIncidentTypeCustomField',
      description:
        'Create a Custom Field for an Incident Type\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
      summary: 'Create a Custom Field for an Incident Type',
      responses: {
        '201': {
          description: 'The custom field object created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ field: IncidentTypeCustomFieldsSchema })),
              ),
              examples: {
                simple_example: {
                  summary: 'Response Example',
                  value: {
                    field: {
                      enabled: true,
                      id: 'P123456',
                      name: 'custom_field_1',
                      type: 'field',
                      self: 'https://api.pagerduty.com/incidents/types/P567890/custom_fields/P123456',
                      description: null,
                      field_type: 'single_value',
                      data_type: 'string',
                      updated_at: '2021-06-01T21:30:42Z',
                      created_at: '2021-06-01T21:30:42Z',
                      display_name: 'Custom Field 1',
                      default_value: null,
                      incident_type: 'P567890',
                      summary: 'custom_field_1',
                    },
                  },
                },
                fixed_value_example: {
                  summary: 'Example for Fixed-Value Field',
                  value: {
                    field: {
                      enabled: true,
                      id: 'P4567',
                      name: 'development_environment',
                      type: 'field',
                      self: 'https://api.pagerduty.com/incidents/types/P567890/custom_fields/P4567',
                      description: 'The environment that the issue occurred in',
                      field_type: 'single_value_fixed',
                      data_type: 'string',
                      updated_at: '2021-06-01T21:30:43Z',
                      created_at: '2021-06-01T21:30:43Z',
                      display_name: 'Development Environment',
                      default_value: null,
                      incident_type: 'P567890',
                      summary: 'development_environment',
                      field_options: [
                        {
                          id: 'PT4KHEE',
                          type: 'field_option',
                          data: { data_type: 'string', value: 'staging' },
                          created_at: '2021-06-01T21:30:43Z',
                          updated_at: '2021-06-01T21:30:43Z',
                        },
                        {
                          id: 'P5IYCNZ',
                          type: 'field_option',
                          data: { data_type: 'string', value: 'production' },
                          created_at: '2021-06-01T21:30:42Z',
                          updated_at: '2021-06-01T21:30:42Z',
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
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type_id_or_name: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field: Schema.Struct({
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'The name of the custom field.' }),
            display_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'The display name of the Incident Type.' }),
            data_type: Schema.String.annotate({
              description: 'The data type of the custom field.',
            }),
            field_type: Schema.Literals([
              'single_value',
              'single_value_fixed',
              'multi_value',
              'multi_value_fixed',
            ]).annotate({ description: 'The field type of the custom field.' }),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'The description of the custom field.' }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Whether the custom field is enabled.' }),
            ),
            default_value: Schema.optionalKey(
              Schema.String.annotate({ description: 'The default value of the custom field.' }),
            ),
            field_options: Schema.optionalKey(
              Schema.Array(CustomFieldsFieldOptionSchema).annotate({
                description:
                  'The options for the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When creating a fixed-value custom field, this property is required, as the field must be created with at least one field option.',
              }),
            ),
          }).annotate({ description: 'Details of the custom field to be created.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    describeRoute({
      tags: ['Incident Types'],
      operationId: 'getIncidentTypeCustomField',
      description:
        'Get a custom field for an incident type.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.read`\n',
      summary: 'Get an Incident Type Custom Field',
      responses: {
        '200': {
          description: 'The incident type custom field requested.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ field: IncidentTypeCustomFieldWithOptionsSchema }),
                ),
              ),
              examples: {
                simple_example: {
                  summary: 'Response Example - No query parameter',
                  value: {
                    field: {
                      enabled: true,
                      id: 'P123456',
                      name: 'environment',
                      type: 'field',
                      self: 'https://api.pagerduty.com/incidents/types/P567890/custom_fields/P123456',
                      description: 'The environment that the issue occurred in',
                      field_type: 'single_value_fixed',
                      data_type: 'string',
                      updated_at: '2021-06-01T21:30:42Z',
                      created_at: '2021-06-01T21:30:42Z',
                      display_name: 'Environment',
                      default_value: null,
                      incident_type: 'P567890',
                      summary: 'environment',
                    },
                  },
                },
                example_with_field_options: {
                  summary: 'Response Example - Include field options',
                  value: {
                    field: {
                      enabled: true,
                      id: 'P123456',
                      name: 'environment',
                      type: 'field',
                      self: 'https://api.pagerduty.com/incidents/types/P567890/custom_fields/P123456',
                      description: 'The environment that the issue occurred in',
                      field_type: 'single_value_fixed',
                      data_type: 'string',
                      updated_at: '2021-06-01T21:30:42Z',
                      created_at: '2021-06-01T21:30:42Z',
                      display_name: 'Environment',
                      default_value: null,
                      incident_type: 'P567890',
                      summary: 'environment',
                      field_options: [
                        {
                          id: 'PT4KHEE',
                          type: 'field_option',
                          data: { data_type: 'string', value: 'production' },
                          created_at: '2021-06-01T21:30:42Z',
                          updated_at: '2021-06-01T21:30:42Z',
                        },
                        {
                          id: 'P5IYCNZ',
                          type: 'field_option',
                          data: { data_type: 'string', value: 'staging' },
                          created_at: '2021-06-01T21:30:42Z',
                          updated_at: '2021-06-01T21:30:42Z',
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
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type_id_or_name: Schema.String, field_id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'include[]': Schema.optionalKey(Schema.Literal('field_options')) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    describeRoute({
      tags: ['Incident Types'],
      operationId: 'updateIncidentTypeCustomField',
      description:
        'Update a custom field for an incident type. Field Options can also be updated within the same call.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
      summary: 'Update a Custom Field for an Incident Type',
      responses: {
        '200': {
          description: 'The updated custom field object.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ field: IncidentTypeCustomFieldWithOptionsSchema }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    field: {
                      enabled: true,
                      id: 'P123456',
                      name: 'custom_field_1',
                      type: 'field',
                      self: 'https://api.pagerduty.com/incidents/types/P567890/custom_fields/P123456',
                      description: 'The environment that the issue occurred in',
                      field_type: 'single_value_fixed',
                      data_type: 'string',
                      updated_at: '2021-06-01T21:30:42Z',
                      created_at: '2021-06-01T21:30:42Z',
                      display_name: 'Custom Field 1',
                      default_value: null,
                      incident_type: 'P567890',
                      summary: 'custom_field_1',
                      field_options: [
                        {
                          id: 'PT4KHEE',
                          type: 'field_option',
                          data: { data_type: 'string', value: 'production' },
                          created_at: '2021-06-01T21:30:42Z',
                          updated_at: '2021-06-01T21:30:42Z',
                        },
                        {
                          id: 'P5IYCNZ',
                          type: 'field_option',
                          data: { data_type: 'string', value: 'staging' },
                          created_at: '2021-06-01T21:30:42Z',
                          updated_at: '2021-06-01T21:30:42Z',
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
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type_id_or_name: Schema.String, field_id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field: Schema.Struct({
            display_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'The display name of the Incident Type.' }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Whether the Incident Type is enabled.' }),
            ),
            default_value: Schema.optionalKey(
              Schema.String.annotate({ description: 'The default value of the custom field.' }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'The description of the custom field.' }),
            ),
            field_options: Schema.optionalKey(
              Schema.Array(CustomFieldsFieldOptionSchema).annotate({
                description:
                  'List of options to upsert on the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When an `id` property is included, this will update the value of the specified field option. Without an `id` property, that field option will be added to the field. Any existing field options not included in the upsert list will be deleted (unless the current default value refers to a field option to be deleted).',
              }),
            ),
          }).annotate({ description: 'Details of the custom field to be updated.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    describeRoute({
      tags: ['Incident Types'],
      operationId: 'deleteIncidentTypeCustomField',
      description:
        'Delete a custom field for an incident type.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
      summary: 'Delete a Custom Field for an Incident Type',
      responses: {
        '204': { description: 'The field was deleted successfully.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type_id_or_name: Schema.String, field_id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options',
    describeRoute({
      tags: ['Incident Types'],
      operationId: 'listIncidentTypeCustomField',
      description:
        'List field options for a custom field.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.read`\n',
      summary: 'List Field Options on a Custom Field',
      responses: {
        '200': {
          description: 'The field option for the custom field requested.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ field_options: Schema.Array(CustomFieldsFieldOptionSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    field_options: [
                      {
                        data: { data_type: 'string', value: 'option1' },
                        id: 'PQ9K7I8',
                        type: 'field_option',
                        updated_at: '2021-06-01T21:30:42Z',
                        created_at: '2021-06-01T21:30:42Z',
                      },
                      {
                        data: { data_type: 'string', value: 'option2' },
                        id: 'PZ9K7I9',
                        type: 'field_option',
                        updated_at: '2021-06-01T21:30:42Z',
                        created_at: '2021-06-01T21:30:42Z',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type_id_or_name: Schema.String, field_id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options',
    describeRoute({
      tags: ['Incident Types'],
      operationId: 'createIncidentTypeCustomFieldFieldOptions',
      description:
        'Create a field option for a custom field.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
      summary: 'Create a Field Option for a Custom Field',
      responses: {
        '201': {
          description: 'The field option for the custom field created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ field_option: CustomFieldsEditableFieldOptionSchema }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    field_option: {
                      id: 'P123456',
                      data: { data_type: 'string', value: 'option_1' },
                      type: 'field_option',
                      created_at: '2021-06-01T21:30:42Z',
                      updated_at: '2021-06-01T21:30:42Z',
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
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type_id_or_name: Schema.String, field_id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_option: Schema.Struct({
            data: Schema.Struct({
              data_type: Schema.String.annotate({
                description: 'The data type of the Field Option for the Custom Field.',
              }),
              value: Schema.String.annotate({
                description: 'The value of the Field Option for the Custom Field.',
              }),
            }),
          }).annotate({ description: 'Details of the field option to be created.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    describeRoute({
      tags: ['Incident Types'],
      operationId: 'getIncidentTypeCustomFieldFieldOptions',
      description:
        'Get a field option on a custom field\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.read`\n',
      summary: 'Get a Field Option on a Custom Field',
      responses: {
        '200': {
          description: 'The field option of the custom field requested.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ field_option: CustomFieldsEditableFieldOptionSchema }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    field_option: {
                      data: { data_type: 'string', value: 'option1' },
                      id: 'PQ9K7I8',
                      type: 'field_option',
                      updated_at: '2021-06-01T21:30:42Z',
                      created_at: '2021-06-01T21:30:42Z',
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
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_id_or_name: Schema.String,
          field_option_id: Schema.String,
          field_id: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    describeRoute({
      tags: ['Incident Types'],
      operationId: 'updateIncidentTypeCustomFieldFieldOption',
      description:
        'Update a field option for a custom field.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
      summary: 'Update a Field Option for a Custom Field',
      responses: {
        '200': {
          description: 'The field option for the custom field updated.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ field_option: CustomFieldsEditableFieldOptionSchema }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    field_option: {
                      data: { data_type: 'string', value: 'option_1' },
                      id: 'P123456',
                      type: 'field_option',
                      created_at: '2021-06-01T21:30:42Z',
                      updated_at: '2021-06-01T21:30:42Z',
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
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_id_or_name: Schema.String,
          field_option_id: Schema.String,
          field_id: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_option: Schema.Struct({
            data: Schema.Struct({
              data_type: Schema.String.annotate({
                description: 'The data type of the Field Option on the Custom Field.',
              }),
              value: Schema.String.annotate({
                description: 'The value of the Field Option on the Custom Field.',
              }),
            }),
          }).annotate({
            description: 'Details of the field option on a custom field to be updated.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    describeRoute({
      tags: ['Incident Types'],
      operationId: 'deleteIncidentTypeCustomFieldFieldOption',
      description:
        'Delete a field option for a custom field.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
      summary: 'Delete a Field Option for a Custom Field',
      responses: {
        '204': { description: 'The field option was deleted successfully.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_id_or_name: Schema.String,
          field_option_id: Schema.String,
          field_id: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/custom_fields',
    describeRoute({
      tags: ['Incident Custom Fields'],
      operationId: 'listCustomFieldsFields',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields/get)\n\nList Custom Fields on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.read`\n',
      summary: 'List Fields',
      deprecated: true,
      responses: {
        '200': {
          description: 'A list of fields.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ fields: Schema.Array(CustomFieldsFieldWithOptionsSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    fields: [
                      {
                        id: 'P5IYCNZ',
                        type: 'field',
                        summary: 'environment',
                        self: 'https://api.pagerduty.com/incidents/custom_fields/P5IYCNZ',
                        data_type: 'string',
                        name: 'environment',
                        display_name: 'Environment',
                        description: 'The environment that the issue occurred in',
                        field_type: 'single_value_fixed',
                        created_at: '2021-06-01T21:30:42Z',
                        updated_at: '2021-06-01T21:30:42Z',
                        default_value: null,
                        field_options: [
                          {
                            id: 'PT4KHEE',
                            type: 'field_option',
                            data: { data_type: 'string', value: 'abc' },
                            created_at: '2021-06-01T21:30:42Z',
                            updated_at: '2021-06-01T21:30:42Z',
                          },
                        ],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'include[]': Schema.optionalKey(Schema.Literal('field_options')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/custom_fields',
    describeRoute({
      tags: ['Incident Custom Fields'],
      operationId: 'createCustomFieldsField',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields/post)\n\nCreates a new Custom Field on the Base Incident Type, along with the Field Options if provided. \\\nAn account may have up to 10 Fields.\n\nScoped OAuth requires: `custom_fields.write`\n',
      summary: 'Create a Field',
      deprecated: true,
      responses: {
        '201': {
          description: 'The field object created, along with the Field Options if provided.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ field: CustomFieldsFieldWithOptionsSchema }),
                ),
              ),
              examples: {
                response1: {
                  summary: 'Example: With field_options and single-value',
                  value: {
                    field: {
                      id: 'P5IYCNZ',
                      type: 'field',
                      summary: 'environment',
                      self: 'https://api.pagerduty.com/incidents/custom_fields/P5IYCNZ',
                      data_type: 'string',
                      name: 'environment',
                      display_name: 'Environment',
                      field_type: 'single_value_fixed',
                      description: 'The environment that the issue occurred in',
                      created_at: '2021-06-01T21:30:42Z',
                      updated_at: '2021-06-01T21:30:42Z',
                      default_value: 'staging',
                      field_options: [
                        {
                          id: 'PT4KHEE',
                          type: 'field_option',
                          data: { data_type: 'string', value: 'production' },
                          created_at: '2021-06-01T21:30:42Z',
                          updated_at: '2021-06-01T21:30:42Z',
                        },
                        {
                          id: 'P5IYCNZ',
                          type: 'field_option',
                          data: { data_type: 'string', value: 'staging' },
                          created_at: '2021-06-01T21:30:42Z',
                          updated_at: '2021-06-01T21:30:42Z',
                        },
                      ],
                    },
                  },
                },
                response2: {
                  summary: 'Example: With field_options and multi-value',
                  value: {
                    field: {
                      id: 'P5IYCNZ',
                      type: 'field',
                      summary: 'environment',
                      self: 'https://api.pagerduty.com/incidents/custom_fields/P5IYCNZ',
                      data_type: 'string',
                      name: 'environment',
                      display_name: 'Environment',
                      field_type: 'multi_value_fixed',
                      description: 'The environment that the issue occurred in',
                      created_at: '2021-06-01T21:30:42Z',
                      updated_at: '2021-06-01T21:30:42Z',
                      default_value: ['production', 'staging'],
                      field_options: [
                        {
                          id: 'PT4KHEE',
                          type: 'field_option',
                          data: { data_type: 'string', value: 'production' },
                          created_at: '2021-06-01T21:30:42Z',
                          updated_at: '2021-06-01T21:30:42Z',
                        },
                        {
                          id: 'P5IYCNZ',
                          type: 'field_option',
                          data: { data_type: 'string', value: 'staging' },
                          created_at: '2021-06-01T21:30:42Z',
                          updated_at: '2021-06-01T21:30:42Z',
                        },
                      ],
                    },
                  },
                },
                response3: {
                  summary: 'Example: Without field_options',
                  value: {
                    field: {
                      id: 'P5IYCNZ',
                      type: 'field',
                      summary: 'environment',
                      self: 'https://api.pagerduty.com/incidents/custom_fields/P5IYCNZ',
                      data_type: 'string',
                      field_type: 'single_value',
                      name: 'environment',
                      display_name: 'Environment',
                      description: 'The environment that the issue occurred in',
                      default_value: 'production',
                      created_at: '2021-06-01T21:30:42Z',
                      updated_at: '2021-06-01T21:30:42Z',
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
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ field: CustomFieldsFieldWithOptionsSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/custom_fields/:field_id',
    describeRoute({
      tags: ['Incident Custom Fields'],
      operationId: 'getCustomFieldsField',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}/get)\n\nShow detailed information about a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.read`\n',
      summary: 'Get a Field',
      deprecated: true,
      responses: {
        '200': {
          description: 'The field requested.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ field: CustomFieldsFieldWithOptionsSchema }),
                ),
              ),
              examples: {
                response1: {
                  summary: 'Example: No query parameters',
                  value: {
                    field: {
                      id: 'P5IYCNZ',
                      type: 'field',
                      summary: 'environment',
                      self: 'https://api.pagerduty.com/incidents/custom_fields/P5IYCNZ',
                      data_type: 'string',
                      name: 'environment',
                      display_name: 'Environment',
                      description: 'The environment that the issue occurred in',
                      field_type: 'multi_value',
                      default_value: null,
                      created_at: '2021-06-01T21:30:42Z',
                      updated_at: '2021-06-01T21:30:42Z',
                    },
                  },
                },
                response2: {
                  summary: 'Example: Using include[]=field_options',
                  value: {
                    field: {
                      id: 'P5IYCNZ',
                      type: 'field',
                      summary: 'environment',
                      self: 'https://api.pagerduty.com/incidents/custom_fields/P5IYCNZ',
                      data_type: 'string',
                      name: 'environment',
                      display_name: 'Environment',
                      description: 'The environment that the issue occurred in',
                      field_type: 'single_value_fixed',
                      created_at: '2021-06-01T21:30:42Z',
                      updated_at: '2021-06-01T21:30:42Z',
                      default_value: null,
                      field_options: [
                        {
                          id: 'PT4KHEE',
                          type: 'field_option',
                          data: { data_type: 'string', value: 'production' },
                          created_at: '2021-06-01T21:30:42Z',
                          updated_at: '2021-06-01T21:30:42Z',
                        },
                        {
                          id: 'P5IYCNZ',
                          type: 'field_option',
                          data: { data_type: 'string', value: 'staging' },
                          created_at: '2021-06-01T21:30:42Z',
                          updated_at: '2021-06-01T21:30:42Z',
                        },
                      ],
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ field_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'include[]': Schema.optionalKey(Schema.Literal('field_options')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/custom_fields/:field_id',
    describeRoute({
      tags: ['Incident Custom Fields'],
      operationId: 'updateCustomFieldsField',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}/put)\n\nUpdate a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.write`\n',
      summary: 'Update a Field',
      deprecated: true,
      responses: {
        '200': {
          description: 'The field object updated.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ field: CustomFieldsFieldSchema })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    field: {
                      id: 'P5IYCNZ',
                      type: 'field',
                      summary: 'old_name',
                      self: 'https://api.pagerduty.com/incidents/custom_fields/P5IYCNZ',
                      data_type: 'string',
                      name: 'old_name',
                      display_name: 'New Display Name!',
                      description: 'New description!',
                      field_type: 'single_value',
                      default_value: null,
                      created_at: '2021-06-01T21:30:42Z',
                      updated_at: '2021-06-01T21:30:42Z',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ field_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ field: CustomFieldsEditableFieldSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/custom_fields/:field_id',
    describeRoute({
      tags: ['Incident Custom Fields'],
      operationId: 'deleteCustomFieldsField',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}/delete)\n\nDelete a Custom Field from the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.write`\n',
      summary: 'Delete a Field',
      deprecated: true,
      responses: {
        '204': { description: 'The field was deleted successfully.' },
        '400': ArgumentErrorResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ field_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/custom_fields/:field_id/field_options',
    describeRoute({
      tags: ['Incident Custom Fields'],
      operationId: 'listCustomFieldsFieldOptions',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}~1field_options/get)\n\nList all enabled Field Options for a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.read`\n',
      summary: 'List Field Options',
      deprecated: true,
      responses: {
        '200': {
          description: 'A list of field options.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ field_options: Schema.Array(CustomFieldsFieldOptionSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    field_options: [
                      {
                        id: 'PQ9K7I8',
                        type: 'field_option',
                        data: { data_type: 'string', value: 'production' },
                        created_at: '2021-06-01T21:30:42Z',
                        updated_at: '2021-06-01T21:30:42Z',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ field_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/custom_fields/:field_id/field_options',
    describeRoute({
      tags: ['Incident Custom Fields'],
      operationId: 'createCustomFieldsFieldOption',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}~1field_options/post)\n\nCreate a new Field Option for a Custom Field on the Base Incident Type. Field Options may only be created for Fields that have `field_options`. A Field may have no more than 10 enabled options.\n\nScoped OAuth requires: `custom_fields.write`\n',
      summary: 'Create a Field Option',
      deprecated: true,
      responses: {
        '201': {
          description: 'The field option created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ field_option: CustomFieldsFieldOptionSchema }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    field_option: {
                      id: 'PQ9K7I8',
                      type: 'field_option',
                      data: { data_type: 'string', value: 'production' },
                      created_at: '2021-06-01T21:30:42Z',
                      updated_at: '2021-06-01T21:30:42Z',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ field_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ field_option: CustomFieldsFieldOptionSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/custom_fields/:field_id/field_options/:field_option_id',
    describeRoute({
      tags: ['Incident Custom Fields'],
      operationId: 'updateCustomFieldsFieldOption',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options/{field_option_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}~1field_options~1{field_option_id}/put)\n\nUpdate a Field Option for a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.write`\n',
      summary: 'Update a Field Option',
      deprecated: true,
      responses: {
        '200': {
          description: 'The field option object updated.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ field_option: CustomFieldsFieldOptionSchema }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    field_option: {
                      id: 'PQ9K7I8',
                      type: 'field_option',
                      data: { data_type: 'string', value: 'prod' },
                      created_at: '2021-06-01T21:30:42Z',
                      updated_at: '2021-06-01T21:30:42Z',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ field_id: Schema.String, field_option_id: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ field_option: CustomFieldsEditableFieldOptionSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/custom_fields/:field_id/field_options/:field_option_id',
    describeRoute({
      tags: ['Incident Custom Fields'],
      operationId: 'deleteCustomFieldsFieldOption',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options/{field_option_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}~1field_options~1{field_option_id}/delete)\n\nDelete a Field Option for a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.write`\n',
      summary: 'Delete a Field Option',
      deprecated: true,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ field_id: Schema.String, field_option_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
