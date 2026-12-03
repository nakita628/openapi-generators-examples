import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z
                  .object({
                    id: z.uuid().meta({ description: 'The unique ID of the schedule.' }),
                    timetable: z
                      .union([
                        z.object({
                          'per-hour': z
                            .int()
                            .meta({
                              description:
                                'Number of times a schedule triggers per hour, value must be between 1 and 60',
                            }),
                          'hours-of-day': z
                            .array(
                              z
                                .int()
                                .meta({
                                  description:
                                    'Hour in a day in UTC, value must be between 0 and 24',
                                }),
                            )
                            .meta({
                              description: 'Hours in a day in which the schedule triggers.',
                            }),
                          'days-of-week': z
                            .array(
                              z
                                .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                                .meta({ description: 'Day in a week, in three letters format' }),
                            )
                            .meta({
                              description: 'Days in a week in which the schedule triggers.',
                            }),
                          'days-of-month': z
                            .array(
                              z.int().meta({ description: 'Day in a month, between 1 and 31.' }),
                            )
                            .meta({
                              description:
                                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                            })
                            .exactOptional(),
                          months: z
                            .array(
                              z
                                .enum([
                                  'MAR',
                                  'NOV',
                                  'DEC',
                                  'JUN',
                                  'MAY',
                                  'OCT',
                                  'FEB',
                                  'APR',
                                  'SEP',
                                  'AUG',
                                  'JAN',
                                  'JUL',
                                ])
                                .meta({ description: 'Month, in three letters format.' }),
                            )
                            .meta({ description: 'Months in which the schedule triggers.' })
                            .exactOptional(),
                        }),
                        z.object({
                          'per-hour': z
                            .int()
                            .meta({
                              description:
                                'Number of times a schedule triggers per hour, value must be between 1 and 60',
                            }),
                          'hours-of-day': z
                            .array(
                              z
                                .int()
                                .meta({
                                  description:
                                    'Hour in a day in UTC, value must be between 0 and 24',
                                }),
                            )
                            .meta({
                              description: 'Hours in a day in which the schedule triggers.',
                            }),
                          'days-of-month': z
                            .array(
                              z.int().meta({ description: 'Day in a month, between 1 and 31.' }),
                            )
                            .meta({
                              description:
                                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                            }),
                          'days-of-week': z
                            .array(
                              z
                                .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                                .meta({ description: 'Day in a week, in three letters format' }),
                            )
                            .meta({ description: 'Days in a week in which the schedule triggers.' })
                            .exactOptional(),
                          months: z
                            .array(
                              z
                                .enum([
                                  'MAR',
                                  'NOV',
                                  'DEC',
                                  'JUN',
                                  'MAY',
                                  'OCT',
                                  'FEB',
                                  'APR',
                                  'SEP',
                                  'AUG',
                                  'JAN',
                                  'JUL',
                                ])
                                .meta({ description: 'Month, in three letters format.' }),
                            )
                            .meta({ description: 'Months in which the schedule triggers.' })
                            .exactOptional(),
                        }),
                      ])
                      .meta({ description: 'Timetable that specifies when a schedule triggers.' }),
                    'updated-at': z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The date and time the pipeline was last updated.' }),
                    name: z.string().meta({ description: 'Name of the schedule.' }),
                    'created-at': z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The date and time the pipeline was created.' }),
                    'project-slug': z
                      .string()
                      .meta({
                        description: 'The project-slug for the schedule',
                        examples: ['gh/CircleCI-Public/api-preview-docs'],
                      }),
                    parameters: z
                      .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
                      .meta({
                        description:
                          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
                        examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
                      }),
                    actor: z
                      .object({
                        avatar_url: z
                          .string()
                          .meta({ description: "URL to the user's avatar on the VCS" }),
                        id: z.uuid().meta({ description: 'The unique ID of the user.' }),
                        login: z
                          .string()
                          .meta({ description: 'The login information for the user on the VCS.' }),
                        name: z.string().meta({ description: 'The name of the user.' }),
                      })
                      .meta({
                        description: 'The attribution actor who will run the scheduled pipeline.',
                      }),
                    description: z.string().meta({ description: 'Description of the schedule.' }),
                  })
                  .meta({ description: 'A schedule response' }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', z.object({ 'schedule-id': z.uuid() })),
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
                z
                  .object({ message: z.string().meta({ description: 'A human-readable message' }) })
                  .meta({ description: 'message response' }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', z.object({ 'schedule-id': z.uuid() })),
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
                z
                  .object({
                    id: z.uuid().meta({ description: 'The unique ID of the schedule.' }),
                    timetable: z
                      .union([
                        z.object({
                          'per-hour': z
                            .int()
                            .meta({
                              description:
                                'Number of times a schedule triggers per hour, value must be between 1 and 60',
                            }),
                          'hours-of-day': z
                            .array(
                              z
                                .int()
                                .meta({
                                  description:
                                    'Hour in a day in UTC, value must be between 0 and 24',
                                }),
                            )
                            .meta({
                              description: 'Hours in a day in which the schedule triggers.',
                            }),
                          'days-of-week': z
                            .array(
                              z
                                .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                                .meta({ description: 'Day in a week, in three letters format' }),
                            )
                            .meta({
                              description: 'Days in a week in which the schedule triggers.',
                            }),
                          'days-of-month': z
                            .array(
                              z.int().meta({ description: 'Day in a month, between 1 and 31.' }),
                            )
                            .meta({
                              description:
                                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                            })
                            .exactOptional(),
                          months: z
                            .array(
                              z
                                .enum([
                                  'MAR',
                                  'NOV',
                                  'DEC',
                                  'JUN',
                                  'MAY',
                                  'OCT',
                                  'FEB',
                                  'APR',
                                  'SEP',
                                  'AUG',
                                  'JAN',
                                  'JUL',
                                ])
                                .meta({ description: 'Month, in three letters format.' }),
                            )
                            .meta({ description: 'Months in which the schedule triggers.' })
                            .exactOptional(),
                        }),
                        z.object({
                          'per-hour': z
                            .int()
                            .meta({
                              description:
                                'Number of times a schedule triggers per hour, value must be between 1 and 60',
                            }),
                          'hours-of-day': z
                            .array(
                              z
                                .int()
                                .meta({
                                  description:
                                    'Hour in a day in UTC, value must be between 0 and 24',
                                }),
                            )
                            .meta({
                              description: 'Hours in a day in which the schedule triggers.',
                            }),
                          'days-of-month': z
                            .array(
                              z.int().meta({ description: 'Day in a month, between 1 and 31.' }),
                            )
                            .meta({
                              description:
                                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                            }),
                          'days-of-week': z
                            .array(
                              z
                                .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                                .meta({ description: 'Day in a week, in three letters format' }),
                            )
                            .meta({ description: 'Days in a week in which the schedule triggers.' })
                            .exactOptional(),
                          months: z
                            .array(
                              z
                                .enum([
                                  'MAR',
                                  'NOV',
                                  'DEC',
                                  'JUN',
                                  'MAY',
                                  'OCT',
                                  'FEB',
                                  'APR',
                                  'SEP',
                                  'AUG',
                                  'JAN',
                                  'JUL',
                                ])
                                .meta({ description: 'Month, in three letters format.' }),
                            )
                            .meta({ description: 'Months in which the schedule triggers.' })
                            .exactOptional(),
                        }),
                      ])
                      .meta({ description: 'Timetable that specifies when a schedule triggers.' }),
                    'updated-at': z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The date and time the pipeline was last updated.' }),
                    name: z.string().meta({ description: 'Name of the schedule.' }),
                    'created-at': z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The date and time the pipeline was created.' }),
                    'project-slug': z
                      .string()
                      .meta({
                        description: 'The project-slug for the schedule',
                        examples: ['gh/CircleCI-Public/api-preview-docs'],
                      }),
                    parameters: z
                      .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
                      .meta({
                        description:
                          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
                        examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
                      }),
                    actor: z
                      .object({
                        avatar_url: z
                          .string()
                          .meta({ description: "URL to the user's avatar on the VCS" }),
                        id: z.uuid().meta({ description: 'The unique ID of the user.' }),
                        login: z
                          .string()
                          .meta({ description: 'The login information for the user on the VCS.' }),
                        name: z.string().meta({ description: 'The name of the user.' }),
                      })
                      .meta({
                        description: 'The attribution actor who will run the scheduled pipeline.',
                      }),
                    description: z.string().meta({ description: 'Description of the schedule.' }),
                  })
                  .meta({ description: 'A schedule response' }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', z.object({ 'schedule-id': z.uuid() })),
    validator(
      'json',
      z
        .object({
          description: z
            .string()
            .meta({ description: 'Description of the schedule.' })
            .exactOptional(),
          name: z.string().meta({ description: 'Name of the schedule.' }).exactOptional(),
          timetable: z
            .object({
              'per-hour': z
                .int()
                .meta({
                  description:
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                })
                .exactOptional(),
              'hours-of-day': z
                .array(
                  z
                    .int()
                    .meta({ description: 'Hour in a day in UTC, value must be between 0 and 24' }),
                )
                .meta({ description: 'Hours in a day in which the schedule triggers.' })
                .exactOptional(),
              'days-of-week': z
                .array(
                  z
                    .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                    .meta({ description: 'Day in a week, in three letters format' }),
                )
                .meta({ description: 'Days in a week in which the schedule triggers.' })
                .exactOptional(),
              'days-of-month': z
                .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
                .meta({
                  description:
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                })
                .exactOptional(),
              months: z
                .array(
                  z
                    .enum([
                      'MAR',
                      'NOV',
                      'DEC',
                      'JUN',
                      'MAY',
                      'OCT',
                      'FEB',
                      'APR',
                      'SEP',
                      'AUG',
                      'JAN',
                      'JUL',
                    ])
                    .meta({ description: 'Month, in three letters format.' }),
                )
                .meta({ description: 'Months in which the schedule triggers.' })
                .exactOptional(),
            })
            .meta({ description: 'Timetable that specifies when a schedule triggers.' })
            .exactOptional(),
          'attribution-actor': z
            .enum(['current', 'system'])
            .meta({
              description: 'The attribution-actor of the scheduled pipeline.',
              examples: ['current'],
            })
            .exactOptional(),
          parameters: z
            .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
            .meta({
              description:
                'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
              examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
            })
            .exactOptional(),
        })
        .meta({ description: 'The parameters for an update schedule request' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
