import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type(PaginationSchema).and(
                  type({
                    log_entries: type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(AcknowledgeLogEntrySchema).or(
                                                  AnnotateLogEntrySchema,
                                                ),
                                              ).or(AssignLogEntrySchema),
                                            ).or(DelegateLogEntrySchema),
                                          ).or(EscalateLogEntrySchema),
                                        ).or(ExhaustEscalationPathLogEntrySchema),
                                      ).or(NotifyLogEntrySchema),
                                    ).or(ReachAckLimitLogEntrySchema),
                                  ).or(ReachTriggerLimitLogEntrySchema),
                                ).or(RepeatEscalationPathLogEntrySchema),
                              ).or(ResolveLogEntrySchema),
                            ).or(SnoozeLogEntrySchema),
                          ).or(TriggerLogEntrySchema),
                        ).or(UnacknowledgeLogEntrySchema),
                      ).or(UrgencyChangeLogEntrySchema),
                    ).array(),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'time_zone?': 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'is_overview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include[]?': "'incidents' | 'services' | 'channels' | 'teams'",
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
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
                type({
                  log_entry: type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(AcknowledgeLogEntrySchema).or(
                                              AnnotateLogEntrySchema,
                                            ),
                                          ).or(AssignLogEntrySchema),
                                        ).or(DelegateLogEntrySchema),
                                      ).or(EscalateLogEntrySchema),
                                    ).or(ExhaustEscalationPathLogEntrySchema),
                                  ).or(NotifyLogEntrySchema),
                                ).or(ReachAckLimitLogEntrySchema),
                              ).or(ReachTriggerLimitLogEntrySchema),
                            ).or(RepeatEscalationPathLogEntrySchema),
                          ).or(ResolveLogEntrySchema),
                        ).or(SnoozeLogEntrySchema),
                      ).or(TriggerLogEntrySchema),
                    ).or(UnacknowledgeLogEntrySchema),
                  ).or(UrgencyChangeLogEntrySchema),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'time_zone?': 'string',
        'include[]?': "'incidents' | 'services' | 'channels' | 'teams'",
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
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
    validator('param', type({ id: 'string' })),
    validator(
      'header',
      type({ accept: 'string', 'content-type': "'application/json'", from: 'string.email' }),
    ),
    validator(
      'json',
      type({
        channel: type({
          details: type('string').describe('New channel details'),
          type: type("'web_trigger' | 'mobile'").describe(
            'Channel type. Cannot be changed and must match the present value.',
          ),
        }).describe('The parameters to update.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
