import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const scheduleHandler = new Hono()
  .get(
    '/schedule/:schedule-id',
    tbValidator('param', Type.Object({ 'schedule-id': Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schedule/:schedule-id',
    tbValidator('param', Type.Object({ 'schedule-id': Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schedule/:schedule-id',
    tbValidator('param', Type.Object({ 'schedule-id': Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object(
        {
          description: Type.Optional(Type.String({ description: 'Description of the schedule.' })),
          name: Type.Optional(Type.String({ description: 'Name of the schedule.' })),
          timetable: Type.Optional(
            Type.Object(
              {
                'per-hour': Type.Optional(
                  Type.Integer({
                    description:
                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  }),
                ),
                'hours-of-day': Type.Optional(
                  Type.Array(
                    Type.Integer({
                      description: 'Hour in a day in UTC, value must be between 0 and 24',
                    }),
                    { description: 'Hours in a day in which the schedule triggers.' },
                  ),
                ),
                'days-of-week': Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('TUE'),
                        Type.Literal('SAT'),
                        Type.Literal('SUN'),
                        Type.Literal('MON'),
                        Type.Literal('THU'),
                        Type.Literal('WED'),
                        Type.Literal('FRI'),
                      ],
                      { description: 'Day in a week, in three letters format' },
                    ),
                    { description: 'Days in a week in which the schedule triggers.' },
                  ),
                ),
                'days-of-month': Type.Optional(
                  Type.Array(Type.Integer({ description: 'Day in a month, between 1 and 31.' }), {
                    description:
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  }),
                ),
                months: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('MAR'),
                        Type.Literal('NOV'),
                        Type.Literal('DEC'),
                        Type.Literal('JUN'),
                        Type.Literal('MAY'),
                        Type.Literal('OCT'),
                        Type.Literal('FEB'),
                        Type.Literal('APR'),
                        Type.Literal('SEP'),
                        Type.Literal('AUG'),
                        Type.Literal('JAN'),
                        Type.Literal('JUL'),
                      ],
                      { description: 'Month, in three letters format.' },
                    ),
                    { description: 'Months in which the schedule triggers.' },
                  ),
                ),
              },
              { description: 'Timetable that specifies when a schedule triggers.' },
            ),
          ),
          'attribution-actor': Type.Optional(
            Type.Union([Type.Literal('current'), Type.Literal('system')], {
              description: 'The attribution-actor of the scheduled pipeline.',
              examples: ['current'],
            }),
          ),
          parameters: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Union([Type.Integer(), Type.String(), Type.Boolean()]),
              {
                description:
                  'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
                examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
              },
            ),
          ),
        },
        { description: 'The parameters for an update schedule request' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
