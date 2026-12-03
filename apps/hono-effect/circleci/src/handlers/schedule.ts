import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const scheduleHandler = new Hono()
  .get(
    '/schedule/:schedule-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'schedule-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schedule/:schedule-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'schedule-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schedule/:schedule-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'schedule-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the schedule.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the schedule.' }),
          ),
          timetable: Schema.optionalKey(
            Schema.Struct({
              'per-hour': Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                }),
              ),
              'hours-of-day': Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Hour in a day in UTC, value must be between 0 and 24',
                  }),
                ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
              ),
              'days-of-week': Schema.optionalKey(
                Schema.Array(
                  Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                    description: 'Day in a week, in three letters format',
                  }),
                ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
              ),
              'days-of-month': Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Day in a month, between 1 and 31.',
                  }),
                ).annotate({
                  description:
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                }),
              ),
              months: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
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
                  ]).annotate({ description: 'Month, in three letters format.' }),
                ).annotate({ description: 'Months in which the schedule triggers.' }),
              ),
            }).annotate({ description: 'Timetable that specifies when a schedule triggers.' }),
          ),
          'attribution-actor': Schema.optionalKey(
            Schema.Literals(['current', 'system']).annotate({
              description: 'The attribution-actor of the scheduled pipeline.',
              jsonSchemaExamples: ['current'],
            }),
          ),
          parameters: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
            ).annotate({
              description:
                'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
              jsonSchemaExamples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
            }),
          ),
        }).annotate({ description: 'The parameters for an update schedule request' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
