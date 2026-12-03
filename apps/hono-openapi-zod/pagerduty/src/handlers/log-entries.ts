import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.intersection(
                  PaginationSchema,
                  z.object({
                    log_entries: z.array(
                      z.xor([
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        time_zone: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        is_overview: z.stringbool().default(false).exactOptional(),
        'include[]': z.enum(['incidents', 'services', 'channels', 'teams']).exactOptional(),
        'team_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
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
                z.object({
                  log_entry: z.xor([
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        time_zone: z.string().exactOptional(),
        'include[]': z.enum(['incidents', 'services', 'channels', 'teams']).exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
        from: z.email(),
      }),
    ),
    validator(
      'json',
      z.object({
        channel: z
          .object({
            details: z.string().meta({ description: 'New channel details' }),
            type: z
              .enum(['web_trigger', 'mobile'])
              .meta({
                description: 'Channel type. Cannot be changed and must match the present value.',
              }),
          })
          .meta({ description: 'The parameters to update.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
