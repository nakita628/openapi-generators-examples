import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const scheduleHandler = new Hono()
  .get(
    '/schedule/:schedule-id',
    describeRoute({
      summary:
        'Get a schedule by ID. Available only on schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions.',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet a schedule by id.',
      tags: ['Schedule'],
      operationId: 'getScheduleById',
      responses: {
        '200': {
          description: 'A schedule object.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: type('string.uuid').describe('The unique ID of the schedule.'),
                  timetable: type(
                    type({
                      'per-hour': type('number.integer').describe(
                        'Number of times a schedule triggers per hour, value must be between 1 and 60',
                      ),
                      'hours-of-day': type(
                        type('number.integer').describe(
                          'Hour in a day in UTC, value must be between 0 and 24',
                        ),
                      )
                        .array()
                        .describe('Hours in a day in which the schedule triggers.'),
                      'days-of-week': type(
                        type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                          'Day in a week, in three letters format',
                        ),
                      )
                        .array()
                        .describe('Days in a week in which the schedule triggers.'),
                      'days-of-month?': type(
                        type('number.integer').describe('Day in a month, between 1 and 31.'),
                      )
                        .array()
                        .describe(
                          'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                        ),
                      'months?': type(
                        type(
                          "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
                        ).describe('Month, in three letters format.'),
                      )
                        .array()
                        .describe('Months in which the schedule triggers.'),
                    }),
                  )
                    .or(
                      type({
                        'per-hour': type('number.integer').describe(
                          'Number of times a schedule triggers per hour, value must be between 1 and 60',
                        ),
                        'hours-of-day': type(
                          type('number.integer').describe(
                            'Hour in a day in UTC, value must be between 0 and 24',
                          ),
                        )
                          .array()
                          .describe('Hours in a day in which the schedule triggers.'),
                        'days-of-month': type(
                          type('number.integer').describe('Day in a month, between 1 and 31.'),
                        )
                          .array()
                          .describe(
                            'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                          ),
                        'days-of-week?': type(
                          type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                            'Day in a week, in three letters format',
                          ),
                        )
                          .array()
                          .describe('Days in a week in which the schedule triggers.'),
                        'months?': type(
                          type(
                            "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
                          ).describe('Month, in three letters format.'),
                        )
                          .array()
                          .describe('Months in which the schedule triggers.'),
                      }),
                    )
                    .describe('Timetable that specifies when a schedule triggers.'),
                  'updated-at': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('The date and time the pipeline was last updated.'),
                  name: type('string').describe('Name of the schedule.'),
                  'created-at': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('The date and time the pipeline was created.'),
                  'project-slug': type('string').describe('The project-slug for the schedule'),
                  parameters: type({ '[string]': 'number.integer | string | boolean' }).describe(
                    'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
                  ),
                  actor: type({
                    avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
                    id: type('string.uuid').describe('The unique ID of the user.'),
                    login: type('string').describe(
                      'The login information for the user on the VCS.',
                    ),
                    name: type('string').describe('The name of the user.'),
                  }).describe('The attribution actor who will run the scheduled pipeline.'),
                  description: type('string').describe('Description of the schedule.'),
                }).describe('A schedule response'),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'schedule-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schedule/:schedule-id',
    describeRoute({
      summary: 'Delete a schedule',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nDeletes a schedule by ID. Available only on schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions.',
      tags: ['Schedule'],
      operationId: 'deleteScheduleById',
      responses: {
        '200': {
          description: 'A confirmation message.',
          content: {
            'application/json': {
              schema: resolver(
                type({ message: type('string').describe('A human-readable message') }).describe(
                  'message response',
                ),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'schedule-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schedule/:schedule-id',
    describeRoute({
      summary: 'Update a schedule',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nUpdates a schedule and returns the updated schedule. Available only on schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions. To update schedule triggers for GitHub App pipeline definitions, use the [Update trigger](https://circleci.com/docs/api/v2/index.html#tag/Trigger/operation/updateTrigger) endpoint.',
      tags: ['Schedule'],
      operationId: 'updateSchedule',
      responses: {
        '200': {
          description: 'A schedule object.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: type('string.uuid').describe('The unique ID of the schedule.'),
                  timetable: type(
                    type({
                      'per-hour': type('number.integer').describe(
                        'Number of times a schedule triggers per hour, value must be between 1 and 60',
                      ),
                      'hours-of-day': type(
                        type('number.integer').describe(
                          'Hour in a day in UTC, value must be between 0 and 24',
                        ),
                      )
                        .array()
                        .describe('Hours in a day in which the schedule triggers.'),
                      'days-of-week': type(
                        type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                          'Day in a week, in three letters format',
                        ),
                      )
                        .array()
                        .describe('Days in a week in which the schedule triggers.'),
                      'days-of-month?': type(
                        type('number.integer').describe('Day in a month, between 1 and 31.'),
                      )
                        .array()
                        .describe(
                          'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                        ),
                      'months?': type(
                        type(
                          "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
                        ).describe('Month, in three letters format.'),
                      )
                        .array()
                        .describe('Months in which the schedule triggers.'),
                    }),
                  )
                    .or(
                      type({
                        'per-hour': type('number.integer').describe(
                          'Number of times a schedule triggers per hour, value must be between 1 and 60',
                        ),
                        'hours-of-day': type(
                          type('number.integer').describe(
                            'Hour in a day in UTC, value must be between 0 and 24',
                          ),
                        )
                          .array()
                          .describe('Hours in a day in which the schedule triggers.'),
                        'days-of-month': type(
                          type('number.integer').describe('Day in a month, between 1 and 31.'),
                        )
                          .array()
                          .describe(
                            'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                          ),
                        'days-of-week?': type(
                          type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                            'Day in a week, in three letters format',
                          ),
                        )
                          .array()
                          .describe('Days in a week in which the schedule triggers.'),
                        'months?': type(
                          type(
                            "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
                          ).describe('Month, in three letters format.'),
                        )
                          .array()
                          .describe('Months in which the schedule triggers.'),
                      }),
                    )
                    .describe('Timetable that specifies when a schedule triggers.'),
                  'updated-at': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('The date and time the pipeline was last updated.'),
                  name: type('string').describe('Name of the schedule.'),
                  'created-at': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('The date and time the pipeline was created.'),
                  'project-slug': type('string').describe('The project-slug for the schedule'),
                  parameters: type({ '[string]': 'number.integer | string | boolean' }).describe(
                    'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
                  ),
                  actor: type({
                    avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
                    id: type('string.uuid').describe('The unique ID of the user.'),
                    login: type('string').describe(
                      'The login information for the user on the VCS.',
                    ),
                    name: type('string').describe('The name of the user.'),
                  }).describe('The attribution actor who will run the scheduled pipeline.'),
                  description: type('string').describe('Description of the schedule.'),
                }).describe('A schedule response'),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'schedule-id': 'string.uuid' })),
    validator(
      'json',
      type({
        'description?': type('string').describe('Description of the schedule.'),
        'name?': type('string').describe('Name of the schedule.'),
        'timetable?': type({
          'per-hour?': type('number.integer').describe(
            'Number of times a schedule triggers per hour, value must be between 1 and 60',
          ),
          'hours-of-day?': type(
            type('number.integer').describe('Hour in a day in UTC, value must be between 0 and 24'),
          )
            .array()
            .describe('Hours in a day in which the schedule triggers.'),
          'days-of-week?': type(
            type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
              'Day in a week, in three letters format',
            ),
          )
            .array()
            .describe('Days in a week in which the schedule triggers.'),
          'days-of-month?': type(
            type('number.integer').describe('Day in a month, between 1 and 31.'),
          )
            .array()
            .describe(
              'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
            ),
          'months?': type(
            type(
              "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
            ).describe('Month, in three letters format.'),
          )
            .array()
            .describe('Months in which the schedule triggers.'),
        }).describe('Timetable that specifies when a schedule triggers.'),
        'attribution-actor?': type("'current' | 'system'").describe(
          'The attribution-actor of the scheduled pipeline.',
        ),
        'parameters?': type({ '[string]': 'number.integer | string | boolean' }).describe(
          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        ),
      }).describe('The parameters for an update schedule request'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
