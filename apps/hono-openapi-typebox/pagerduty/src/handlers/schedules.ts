import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuditRecordResponseSchemaSchema,
  UserSchema,
  ScheduleSchema,
  OverrideSchema,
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

export const schedulesHandler = new Hono()
  .get(
    '/schedules',
    describeRoute({
      tags: ['Schedules'],
      operationId: 'listSchedules',
      description:
        'List the on-call schedules.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.read`\n',
      summary: 'List schedules',
      responses: {
        '200': {
          description: 'A paginated array of schedule objects.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({ schedules: Type.Array(ScheduleSchema) }),
                  ]),
                ),
              ),
              examples: {
                'Basic Example': {
                  value: {
                    schedules: [
                      {
                        id: 'PI7DH85',
                        type: 'schedule',
                        summary: 'Daily Engineering Rotation',
                        self: 'https://api.pagerduty.com/schedules/PI7DH85',
                        html_url: 'https://subdomain.pagerduty.com/schedules/PI7DH85',
                        name: 'Daily Engineering Rotation',
                        time_zone: 'America/New_York',
                        description: 'Rotation schedule for engineering',
                        escalation_policies: [
                          {
                            id: 'PT20YPA',
                            type: 'escalation_policy_reference',
                            summary: 'Another Escalation Policy',
                            self: 'https://api.pagerduty.com/escalation_policies/PT20YPA',
                            html_url: 'https://subdomain.pagerduty.com/escalation_policies/PT20YPA',
                          },
                        ],
                        users: [
                          {
                            id: 'PEYSGVF',
                            type: 'user_reference',
                            summary: 'PagerDuty Admin',
                            self: 'https://api.pagerduty.com/users/PEYSGVF',
                            html_url: 'https://subdomain.pagerduty.com/users/PEYSGVF',
                          },
                        ],
                      },
                    ],
                    limit: 100,
                    offset: 0,
                    more: false,
                    total: null,
                  },
                },
                'With Schedule Layers': {
                  summary: 'With Schedule Layers Included',
                  value: {
                    schedules: [
                      {
                        id: 'PI7DH85',
                        type: 'schedule',
                        summary: 'Daily Engineering Rotation',
                        self: 'https://api.pagerduty.com/schedules/PI7DH85',
                        html_url: 'https://subdomain.pagerduty.com/schedules/PI7DH85',
                        name: 'Daily Engineering Rotation',
                        time_zone: 'America/New_York',
                        description: 'Rotation schedule for engineering',
                        escalation_policies: [
                          {
                            id: 'PT20YPA',
                            type: 'escalation_policy_reference',
                            summary: 'Another Escalation Policy',
                            self: 'https://api.pagerduty.com/escalation_policies/PT20YPA',
                            html_url: 'https://subdomain.pagerduty.com/escalation_policies/PT20YPA',
                          },
                        ],
                        users: [
                          {
                            id: 'PEYSGVF',
                            type: 'user_reference',
                            summary: 'PagerDuty Admin',
                            self: 'https://api.pagerduty.com/users/PEYSGVF',
                            html_url: 'https://subdomain.pagerduty.com/users/PEYSGVF',
                          },
                        ],
                        schedule_layers: [
                          {
                            name: 'Night Shift',
                            start: '2015-11-06T20:00:00-05:00',
                            end: '2016-11-06T20:00:00-05:00',
                            rotation_virtual_start: '2015-11-06T20:00:00-05:00',
                            rotation_turn_length_seconds: 86400,
                            users: [
                              {
                                user: {
                                  id: 'PEYSGVF',
                                  type: 'user_reference',
                                  summary: 'PagerDuty Admin',
                                  self: 'https://api.pagerduty.com/users/PEYSGVF',
                                  html_url: 'https://subdomain.pagerduty.com/users/PEYSGVF',
                                },
                              },
                            ],
                            restrictions: [
                              {
                                type: 'daily_restriction',
                                start_time_of_day: '08:00:00',
                                duration_seconds: 32400,
                              },
                            ],
                          },
                        ],
                      },
                    ],
                    limit: 100,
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
          'include[]': Type.Optional(
            Type.Union([
              Type.Literal('schedule_layers'),
              Type.Literal('overrides_subschedule'),
              Type.Literal('final_schedule'),
            ]),
          ),
          time_zone: Type.Optional(Type.String()),
          include_next_oncall_for_user: Type.Optional(Type.String()),
          since: Type.Optional(Type.String({ format: 'date-time' })),
          until: Type.Optional(Type.String({ format: 'date-time' })),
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
  .post(
    '/schedules',
    describeRoute({
      tags: ['Schedules'],
      operationId: 'createSchedule',
      description:
        'Create a new on-call schedule.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
      summary: 'Create a schedule',
      responses: {
        '201': {
          description: 'The schedule object created.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ schedule: ScheduleSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    schedule: {
                      id: 'PI7DH85',
                      type: 'schedule',
                      summary: 'Daily Engineering Rotation',
                      self: 'https://api.pagerduty.com/schedules/PI7DH85',
                      html_url: 'https://subdomain.pagerduty.com/schedules/PI7DH85',
                      name: 'Daily Engineering Rotation',
                      time_zone: 'America/New_York',
                      description: 'Rotation schedule for engineering',
                      escalation_policies: [
                        {
                          id: 'PT20YPA',
                          type: 'escalation_policy_reference',
                          summary: 'Another Escalation Policy',
                          self: 'https://api.pagerduty.com/escalation_policies/PT20YPA',
                          html_url: 'https://subdomain.pagerduty.com/escalation_policies/PT20YPA',
                        },
                      ],
                      users: [
                        {
                          id: 'PEYSGVF',
                          type: 'user_reference',
                          summary: 'PagerDuty Admin',
                          self: 'https://api.pagerduty.com/users/PEYSGVF',
                          html_url: 'https://subdomain.pagerduty.com/users/PEYSGVF',
                        },
                      ],
                      teams: [],
                      schedule_layers: [
                        {
                          name: 'Layer 1',
                          rendered_schedule_entries: [],
                          id: 'PG68P1M',
                          start: '2015-11-06T20:00:00-05:00',
                          rotation_virtual_start: '2015-11-06T20:00:00-05:00',
                          rotation_turn_length_seconds: 86400,
                          users: [
                            {
                              user: {
                                id: 'PEYSGVF',
                                type: 'user_reference',
                                summary: 'PagerDuty Admin',
                                self: 'https://api.pagerduty.com/users/PEYSGVF',
                                html_url: 'https://subdomain.pagerduty.com/users/PEYSGVF',
                              },
                            },
                          ],
                          restrictions: [
                            {
                              type: 'daily_restriction',
                              start_time_of_day: '08:00:00',
                              duration_seconds: 32400,
                            },
                          ],
                        },
                      ],
                      overrides_subschedule: { name: 'Overrides', rendered_schedule_entries: [] },
                      final_schedule: { name: 'Final Schedule', rendered_schedule_entries: [] },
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          overflow: Type.Optional(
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
    validator('json', toStandardSchemaV1(Type.Object({ schedule: ScheduleSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/:id',
    describeRoute({
      tags: ['Schedules'],
      operationId: 'getSchedule',
      description:
        'Show detailed information about a schedule, including entries for each layer.\nScoped OAuth requires: `schedules.read`\n',
      summary: 'Get a schedule',
      responses: {
        '200': {
          description: 'The schedule object.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ schedule: ScheduleSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    schedule: {
                      id: 'PI7DH85',
                      type: 'schedule',
                      summary: 'Daily Engineering Rotation',
                      self: 'https://api.pagerduty.com/schedules/PI7DH85',
                      html_url: 'https://subdomain.pagerduty.com/schedules/PI7DH85',
                      name: 'Daily Engineering Rotation',
                      time_zone: 'America/New_York',
                      description: 'Rotation schedule for engineering',
                      escalation_policies: [
                        {
                          id: 'PT20YPA',
                          type: 'escalation_policy_reference',
                          summary: 'Another Escalation Policy',
                          self: 'https://api.pagerduty.com/escalation_policies/PT20YPA',
                          html_url: 'https://subdomain.pagerduty.com/escalation_policies/PT20YPA',
                        },
                      ],
                      users: [
                        {
                          id: 'PXPGF42',
                          type: 'user_reference',
                          summary: 'Regina Phalange',
                          self: 'https://api.pagerduty.com/users/PXPGF42',
                          html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                        },
                      ],
                      teams: [
                        {
                          id: 'PQ9K7I8',
                          type: 'team_reference',
                          summary: 'Engineering',
                          self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                          html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                        },
                      ],
                      schedule_layers: [
                        {
                          name: 'Layer 1',
                          rendered_schedule_entries: [
                            {
                              start: '2015-11-09T08:00:00-05:00',
                              end: '2015-11-09T17:00:00-05:00',
                              user: {
                                id: 'PXPGF42',
                                type: 'user_reference',
                                summary: 'Regina Phalange',
                                self: 'https://api.pagerduty.com/users/PXPGF42',
                                html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                              },
                            },
                          ],
                          rendered_coverage_percentage: 37.5,
                          id: 'PG68P1M',
                          start: '2015-11-06T21:00:00-05:00',
                          rotation_virtual_start: '2015-11-06T20:00:00-05:00',
                          rotation_turn_length_seconds: 86400,
                          users: [
                            {
                              user: {
                                id: 'PXPGF42',
                                type: 'user_reference',
                                summary: 'Regina Phalange',
                                self: 'https://api.pagerduty.com/users/PXPGF42',
                                html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                              },
                            },
                          ],
                          restrictions: [
                            {
                              type: 'daily_restriction',
                              start_time_of_day: '08:00:00',
                              duration_seconds: 32400,
                            },
                          ],
                        },
                      ],
                      overrides_subschedule: {
                        name: 'Overrides',
                        rendered_schedule_entries: [],
                        rendered_coverage_percentage: 0,
                      },
                      final_schedule: {
                        name: 'Final Schedule',
                        rendered_schedule_entries: [
                          {
                            start: '2015-11-10T08:00:00-05:00',
                            end: '2015-11-10T17:00:00-05:00',
                            user: {
                              id: 'PXPGF42',
                              type: 'user_reference',
                              summary: 'Regina Phalange',
                              self: 'https://api.pagerduty.com/users/PXPGF42',
                              html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                            },
                          },
                        ],
                        rendered_coverage_percentage: 37.5,
                      },
                      next_oncall_for_user: {
                        start: '2021-12-27T16:00:00-05:00',
                        end: '2022-01-03T16:00:00-05:00',
                        user: [
                          {
                            id: 'PCQNVHM',
                            type: 'user_reference',
                            summary: 'Jim Halpert',
                            self: 'https://api.pagerduty.com/users/PCQNVHM',
                            html_url: 'https://subdomain.pagerduty.com/users/PCQNVHM',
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
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time_zone: Type.Optional(Type.String()),
          since: Type.Optional(Type.String({ format: 'date-time' })),
          until: Type.Optional(Type.String({ format: 'date-time' })),
          overflow: Type.Optional(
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
          include_next_oncall_for_user: Type.Optional(Type.String()),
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
    '/schedules/:id',
    describeRoute({
      tags: ['Schedules'],
      operationId: 'updateSchedule',
      description:
        'Update an existing on-call schedule.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
      summary: 'Update a schedule',
      responses: {
        '200': {
          description: 'The updated schedule.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ schedule: ScheduleSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    schedule: {
                      id: 'PI7DH85',
                      type: 'schedule',
                      summary: 'Daily Engineering Rotation',
                      self: 'https://api.pagerduty.com/schedules/PI7DH85',
                      html_url: 'https://subdomain.pagerduty.com/schedules/PI7DH85',
                      name: 'Daily Engineering Rotation',
                      time_zone: 'America/New_York',
                      description: 'Rotation schedule for engineering',
                      escalation_policies: [
                        {
                          id: 'PT20YPA',
                          type: 'escalation_policy_reference',
                          summary: 'Another Escalation Policy',
                          self: 'https://api.pagerduty.com/escalation_policies/PT20YPA',
                          html_url: 'https://subdomain.pagerduty.com/escalation_policies/PT20YPA',
                        },
                      ],
                      users: [
                        {
                          id: 'PXPGF42',
                          type: 'user_reference',
                          summary: 'Regina Phalange',
                          self: 'https://api.pagerduty.com/users/PXPGF42',
                          html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                        },
                      ],
                      teams: [
                        {
                          id: 'PQ9K7I8',
                          type: 'team_reference',
                          summary: 'Engineering',
                          self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                          html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                        },
                      ],
                      schedule_layers: [
                        {
                          name: 'Layer 1',
                          rendered_schedule_entries: [],
                          id: 'PG68P1M',
                          start: '2015-11-06T20:00:00-05:00',
                          rotation_virtual_start: '2015-11-06T20:00:00-05:00',
                          rotation_turn_length_seconds: 86400,
                          users: [
                            {
                              user: {
                                id: 'PXPGF42',
                                type: 'user_reference',
                                summary: 'Regina Phalange',
                                self: 'https://api.pagerduty.com/users/PXPGF42',
                                html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                              },
                            },
                          ],
                          restrictions: [
                            {
                              type: 'daily_restriction',
                              start_time_of_day: '08:00:00',
                              duration_seconds: 32400,
                            },
                          ],
                        },
                      ],
                      overrides_subschedule: { name: 'Overrides', rendered_schedule_entries: [] },
                      final_schedule: { name: 'Final Schedule', rendered_schedule_entries: [] },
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
          overflow: Type.Optional(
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
    validator('json', toStandardSchemaV1(Type.Object({ schedule: ScheduleSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schedules/:id',
    describeRoute({
      tags: ['Schedules'],
      operationId: 'deleteSchedule',
      description:
        'Delete an on-call schedule.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
      summary: 'Delete a schedule',
      responses: {
        '204': { description: 'The schedule was deleted successfully.' },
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/:id/audit/records',
    describeRoute({
      tags: ['Schedules'],
      operationId: 'listSchedulesAuditRecords',
      summary: 'List audit records for a schedule',
      description:
        'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      responses: {
        '200': {
          description: 'Records matching the query criteria.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuditRecordResponseSchemaSchema)),
              examples: { response: { $ref: '#/components/examples/AuditRecordScheduleResponse' } },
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
    '/schedules/:id/overrides',
    describeRoute({
      tags: ['Schedules'],
      operationId: 'listScheduleOverrides',
      description:
        'List overrides for a given time range.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.read`\n',
      summary: 'List overrides',
      responses: {
        '201': {
          description: 'The collection of override objects returned by the query.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ overrides: Type.Array(OverrideSchema) })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    overrides: [
                      {
                        id: 'PQ47DCP',
                        start: '2012-07-01T00:00:00-04:00',
                        end: '2012-07-02T00:00:00-04:00',
                        user: {
                          id: 'PEYSGVF',
                          type: 'user_reference',
                          summary: 'Aurelio Rice',
                          self: 'https://api.pagerduty.com/users/PEYSGVF',
                          html_url: 'https://subdomain.pagerduty.com/users/PEYSGVF',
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since: Type.String({ format: 'date-time' }),
          until: Type.String({ format: 'date-time' }),
          editable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          overflow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
    '/schedules/:id/overrides',
    describeRoute({
      tags: ['Schedules'],
      operationId: 'createScheduleOverride',
      description:
        'Create one or more overrides, each for a specific user covering a specified time range. If you create an override on top of an existing override, the last created override will have priority.\n\nA Schedule determines the time periods that users are On-Call.\n\nNote: An older implementation of this endpoint only supported creating a single ocverride per request. That functionality is still supported, but deprecated and may be removed in the future.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
      summary: 'Create one or more overrides',
      responses: {
        '201': {
          description:
            'A list of overrides requested and a status code indicating whether they were created or rejected',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      status: Type.Optional(
                        Type.Number({
                          description:
                            'HTTP Status Code reflecting the result of creating this specific override, e.g. 201 for success, 400 for invalid parameters.',
                        }),
                      ),
                      errors: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'If present, an array of strings representing human-readable explanations for errors found.',
                        }),
                      ),
                      override: OverrideSchema,
                    }),
                    { minItems: 1, uniqueItems: true, description: '' },
                  ),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: [
                    {
                      status: 201,
                      override: {
                        start: '2021-03-09T05:00:00Z',
                        end: '2021-03-09T17:00:00Z',
                        user: {
                          id: 'P37CSDJ',
                          type: 'user_reference',
                          summary: 'Scott',
                          self: 'https://api.pd-staging.com/users/P37CSDJ',
                          html_url: 'https://pdt-braythwayt.pd-staging.com/users/P37CSDJ',
                        },
                        id: 'Q3X6MJ1LUKD6QW',
                      },
                    },
                    {
                      status: 201,
                      override: {
                        start: '2021-03-10T05:00:00Z',
                        end: '2021-03-10T17:00:00Z',
                        user: {
                          id: 'P37CSDJ',
                          type: 'user_reference',
                          summary: 'Scott',
                          self: 'https://api.pd-staging.com/users/P37CSDJ',
                          html_url: 'https://pdt-braythwayt.pd-staging.com/users/P37CSDJ',
                        },
                        id: 'Q37A85CJZP1DTT',
                      },
                    },
                    {
                      status: 400,
                      errors: ['Override must end after its start'],
                      override: {
                        start: '2021-03-11T05:00:00Z',
                        end: '2021-03-11T05:00:00Z',
                        user: {
                          id: 'P37CSDJ',
                          type: 'user_reference',
                          summary: 'Scott',
                          self: 'https://api.pd-staging.com/users/P37CSDJ',
                          html_url: 'https://pdt-braythwayt.pd-staging.com/users/P37CSDJ',
                        },
                      },
                    },
                  ],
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
        Type.Object({ overrides: Type.Optional(Type.Array(OverrideSchema)) }, { description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schedules/:id/overrides/:override_id',
    describeRoute({
      tags: ['Schedules'],
      operationId: 'deleteScheduleOverride',
      description:
        'Remove an override.\n\nYou cannot remove a past override.\n\nIf the override start time is before the current time, but the end time is after the current time, the override will be truncated to the current time.\n\nIf the override is truncated, the status code will be 200 OK, as opposed to a 204 No Content for a successful delete.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
      summary: 'Delete an override',
      responses: {
        '200': { description: 'The override was truncated.' },
        '204': { description: 'The override was deleted successfully.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), override_id: Type.String() })),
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
    '/schedules/:id/users',
    describeRoute({
      tags: ['Schedules'],
      operationId: 'listScheduleUsers',
      description:
        'List all of the users on call in a given schedule for a given time range.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `users.read`\n',
      summary: 'List users on call.',
      responses: {
        '200': {
          description: 'The users on the given schedule.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ users: Type.Array(UserSchema, { readOnly: true }) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    users: [
                      {
                        id: 'PAM4FGS',
                        type: 'user',
                        summary: 'Kyler Kuhn',
                        self: 'https://api.pagerduty.com/users/PAM4FGS',
                        html_url: 'https://subdomain.pagerduty.com/users/PAM4FGS',
                        name: 'Kyler Kuhn',
                        email: '126_dvm_kyler_kuhn@beahan.name',
                        time_zone: 'Asia/Hong_Kong',
                        color: 'red',
                        role: 'admin',
                        avatar_url: 'https://pd-static-assets.pagerduty.com/users/blank-avatar.png',
                        description: 'Engineer based in HK',
                        invitation_sent: false,
                        contact_methods: [
                          {
                            id: 'PVMGSML',
                            type: 'email_contact_method_reference',
                            summary: 'Work',
                            self: 'https://api.pagerduty.com/users/PAM4FGS/contact_methods/PVMGSMLL',
                          },
                        ],
                        notification_rules: [
                          {
                            id: 'P8GRWKZ',
                            type: 'assignment_notification_rule_reference',
                            summary: 'Default',
                            self: 'https://api.pagerduty.com/users/PAM4FGS/notification_rules/P8GRWKZ',
                            html_url: null,
                          },
                        ],
                        job_title: 'Senior Engineer',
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
                      {
                        id: 'PXPGF42',
                        type: 'user',
                        summary: 'Earline Greenholt',
                        self: 'https://api.pagerduty.com/users/PXPGF42',
                        html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                        name: 'Earline Greenholt',
                        email: '125.greenholt.earline@graham.name',
                        time_zone: 'America/Lima',
                        color: 'green',
                        role: 'admin',
                        avatar_url: 'https://pd-static-assets.pagerduty.com/users/blank-avatar.png',
                        description: "I'm the boss",
                        invitation_sent: false,
                        contact_methods: [
                          {
                            id: 'PTDVERC',
                            type: 'email_contact_method_reference',
                            summary: 'Default',
                            self: 'https://api.pagerduty.com/users/PXPGF42/contact_methods/PTDVERC',
                          },
                        ],
                        notification_rules: [
                          {
                            id: 'P8GRWKK',
                            type: 'assignment_notification_rule_reference',
                            summary: 'Default',
                            self: 'https://api.pagerduty.com/users/PXPGF42/notification_rules/P8GRWKK',
                            html_url: null,
                          },
                        ],
                        job_title: 'Director of Engineering',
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
  .post(
    '/schedules/preview',
    describeRoute({
      tags: ['Schedules'],
      operationId: 'createSchedulePreview',
      description:
        'Preview what an on-call schedule would look like without saving it.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
      summary: 'Preview a schedule',
      responses: {
        '200': {
          description: 'What the schedule will look like if posted.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ schedule: ScheduleSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    schedule: {
                      id: 'PI7DH85',
                      type: 'schedule',
                      summary: 'Daily Engineering Rotation',
                      self: 'https://api.pagerduty.com/schedules/PI7DH85',
                      html_url: 'https://subdomain.pagerduty.com/schedules/PI7DH85',
                      name: 'Daily Engineering Rotation',
                      time_zone: 'America/New_York',
                      description: 'Rotation schedule for engineering',
                      escalation_policies: [],
                      users: [
                        {
                          id: 'PXPGF42',
                          type: 'user_reference',
                          summary: 'Regina Phalange',
                          self: 'https://api.pagerduty.com/users/PXPGF42',
                          html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                        },
                      ],
                      teams: [
                        {
                          id: 'PQ9K7I8',
                          type: 'team_reference',
                          summary: 'Engineering',
                          self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                          html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                        },
                      ],
                      schedule_layers: [
                        {
                          name: 'Layer 1',
                          rendered_schedule_entries: [],
                          id: 'PG68P1M',
                          start: '2015-11-06T20:00:00-05:00',
                          rotation_virtual_start: '2015-11-06T20:00:00-05:00',
                          rotation_turn_length_seconds: 86400,
                          users: [
                            {
                              user: {
                                id: 'PXPGF42',
                                type: 'user_reference',
                                summary: 'Regina Phalange',
                                self: 'https://api.pagerduty.com/users/PXPGF42',
                                html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                              },
                            },
                          ],
                          restrictions: [
                            {
                              type: 'daily_restriction',
                              start_time_of_day: '08:00:00',
                              duration_seconds: 32400,
                            },
                          ],
                        },
                      ],
                      overrides_subschedule: { name: 'Overrides', rendered_schedule_entries: [] },
                      final_schedule: { name: 'Final Schedule', rendered_schedule_entries: [] },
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          since: Type.Optional(Type.String({ format: 'date-time' })),
          until: Type.Optional(Type.String({ format: 'date-time' })),
          overflow: Type.Optional(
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
    validator('json', toStandardSchemaV1(Type.Object({ schedule: ScheduleSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
