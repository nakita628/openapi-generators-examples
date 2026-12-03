import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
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
  PaginationSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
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

export const logEntriesHandler = new Hono()
  .get(
    '/log_entries',
    describeRoute({
      tags: ['Log Entries'],
      operationId: 'listLogEntries',
      description:
        'List all of the incident log entries across the entire account.\n\nA log of all the events that happen to an Incident, and these are exposed as Log Entries.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#log-entries)\n\nScoped OAuth requires: `incidents.read`\n',
      summary: 'List log entries',
      responses: {
        '200': {
          description: 'A paginated array of log entries.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({
                      log_entries: Type.Array(
                        Type.Union([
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
                        ]),
                      ),
                    }),
                  ]),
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
          time_zone: Type.Optional(Type.String()),
          since: Type.Optional(Type.String({ format: 'date-time' })),
          until: Type.Optional(Type.String({ format: 'date-time' })),
          is_overview: Type.Optional(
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
          'include[]': Type.Optional(
            Type.Union([
              Type.Literal('incidents'),
              Type.Literal('services'),
              Type.Literal('channels'),
              Type.Literal('teams'),
            ]),
          ),
          'team_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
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
    '/log_entries/:id',
    describeRoute({
      tags: ['Log Entries'],
      operationId: 'getLogEntry',
      description:
        'Get details for a specific incident log entry. This method provides additional information you can use to get at raw event data.\n\nA log of all the events that happen to an Incident, and these are exposed as Log Entries.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#log-entries)\n\nScoped OAuth requires: `incidents.read`\n',
      summary: 'Get a log entry',
      responses: {
        '200': {
          description: 'A single log entry.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    log_entry: Type.Union([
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
                    ]),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    log_entry: {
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time_zone: Type.Optional(Type.String()),
          'include[]': Type.Optional(
            Type.Union([
              Type.Literal('incidents'),
              Type.Literal('services'),
              Type.Literal('channels'),
              Type.Literal('teams'),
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
    '/log_entries/:id/channel',
    describeRoute({
      tags: ['Log Entries'],
      operationId: 'updateLogEntryChannel',
      description:
        'Update an existing incident log entry channel.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#log-entries)\n\nScoped OAuth requires: `incidents.write`\n',
      summary: 'Update log entry channel information.',
      responses: {
        '202': { description: 'The channel information modification was accepted.' },
        '400': ArgumentErrorResponse,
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
          from: Type.String({ format: 'email' }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          channel: Type.Object(
            {
              details: Type.String({ description: 'New channel details' }),
              type: Type.Union([Type.Literal('web_trigger'), Type.Literal('mobile')], {
                description: 'Channel type. Cannot be changed and must match the present value.',
              }),
            },
            { description: 'The parameters to update.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
