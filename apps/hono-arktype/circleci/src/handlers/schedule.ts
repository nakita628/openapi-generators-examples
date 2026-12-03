import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const scheduleHandler = new Hono()
  .get(
    '/schedule/:schedule-id',
    sValidator('param', type({ 'schedule-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schedule/:schedule-id',
    sValidator('param', type({ 'schedule-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schedule/:schedule-id',
    sValidator('param', type({ 'schedule-id': 'string.uuid' })),
    sValidator(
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
