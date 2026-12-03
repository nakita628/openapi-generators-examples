import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const scheduleHandler = new Hono()
  .get(
    '/schedule/:schedule-id',
    sValidator('param', z.object({ 'schedule-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schedule/:schedule-id',
    sValidator('param', z.object({ 'schedule-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schedule/:schedule-id',
    sValidator('param', z.object({ 'schedule-id': z.uuid() })),
    sValidator(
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
