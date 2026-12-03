import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.intersect([
                  PaginationSchema,
                  v.object({
                    log_entries: v.array(
                      v.union([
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
        time_zone: v.optional(v.string()),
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
        is_overview: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        'include[]': v.optional(v.picklist(['incidents', 'services', 'channels', 'teams'])),
        'team_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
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
                v.object({
                  log_entry: v.union([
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          time_zone: v.string(),
          'include[]': v.picklist(['incidents', 'services', 'channels', 'teams']),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
        from: v.pipe(v.string(), v.email()),
      }),
    ),
    validator(
      'json',
      v.object({
        channel: v.pipe(
          v.object({
            details: v.pipe(v.string(), v.description('New channel details')),
            type: v.pipe(
              v.picklist(['web_trigger', 'mobile']),
              v.description('Channel type. Cannot be changed and must match the present value.'),
            ),
          }),
          v.description('The parameters to update.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
