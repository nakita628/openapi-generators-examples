import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const scheduleHandler = new Hono()
  .get(
    '/schedule/:schedule-id',
    sValidator(
      'param',
      v.object({
        'schedule-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schedule/:schedule-id',
    sValidator(
      'param',
      v.object({
        'schedule-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schedule/:schedule-id',
    sValidator(
      'param',
      v.object({
        'schedule-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            description: v.pipe(v.string(), v.description('Description of the schedule.')),
            name: v.pipe(v.string(), v.description('Name of the schedule.')),
            timetable: v.pipe(
              v.partial(
                v.object({
                  'per-hour': v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                    ),
                  ),
                  'hours-of-day': v.pipe(
                    v.array(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Hour in a day in UTC, value must be between 0 and 24'),
                      ),
                    ),
                    v.description('Hours in a day in which the schedule triggers.'),
                  ),
                  'days-of-week': v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                        v.description('Day in a week, in three letters format'),
                      ),
                    ),
                    v.description('Days in a week in which the schedule triggers.'),
                  ),
                  'days-of-month': v.pipe(
                    v.array(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Day in a month, between 1 and 31.'),
                      ),
                    ),
                    v.description(
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                    ),
                  ),
                  months: v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist([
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
                        ]),
                        v.description('Month, in three letters format.'),
                      ),
                    ),
                    v.description('Months in which the schedule triggers.'),
                  ),
                }),
              ),
              v.description('Timetable that specifies when a schedule triggers.'),
            ),
            'attribution-actor': v.pipe(
              v.picklist(['current', 'system']),
              v.description('The attribution-actor of the scheduled pipeline.'),
              v.metadata({ examples: ['current'] }),
            ),
            parameters: v.pipe(
              v.record(
                v.string(),
                v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()]),
              ),
              v.description(
                'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
              ),
              v.metadata({ examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }] }),
            ),
          }),
        ),
        v.description('The parameters for an update schedule request'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
