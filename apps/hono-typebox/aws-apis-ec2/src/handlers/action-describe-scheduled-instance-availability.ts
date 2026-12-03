import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StringSchema, FilterSchema, DateTimeSchema } from '../components'

export const actionDescribeScheduledInstanceAvailabilityHandler = new Hono()
  .get(
    '/#Action=DescribeScheduledInstanceAvailability',
    tbValidator(
      'query',
      Type.Object({
        DryRun: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        Filter: Type.Optional(Type.Array(Type.Intersect([FilterSchema, Type.Any()]))),
        FirstSlotStartTimeRange: Type.Object(
          {
            EarliestTime: Type.Intersect([
              DateTimeSchema,
              Type.Any({
                description:
                  'The earliest date and time, in UTC, for the Scheduled Instance to start.',
              }),
            ]),
            LatestTime: Type.Intersect([
              DateTimeSchema,
              Type.Any({
                description:
                  'The latest date and time, in UTC, for the Scheduled Instance to start. This value must be later than or equal to the earliest date and at most three months in the future.',
              }),
            ]),
          },
          {
            description:
              'Describes the time period for a Scheduled Instance to start its first schedule. The time period must span less than one day.',
          },
        ),
        MaxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 5,
                () => 'must be >= 5',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxSlotDurationInHours: Type.Optional(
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
        MinSlotDurationInHours: Type.Optional(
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
        NextToken: Type.Optional(Type.String()),
        Recurrence: Type.Object(
          {
            Frequency: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    'The frequency (<code>Daily</code>, <code>Weekly</code>, or <code>Monthly</code>).',
                }),
              ]),
            ),
            Interval: Type.Optional(
              Type.Intersect([
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Any({
                  description:
                    'The interval quantity. The interval unit depends on the value of <code>Frequency</code>. For example, every 2 weeks or every 2 months.',
                }),
              ]),
            ),
            OccurrenceDays: Type.Optional(
              Type.Intersect([
                Type.Array(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Any(),
                  ]),
                ),
                Type.Any({
                  description:
                    "The days. For a monthly schedule, this is one or more days of the month (1-31). For a weekly schedule, this is one or more days of the week (1-7, where 1 is Sunday). You can't specify this value with a daily schedule. If the occurrence is relative to the end of the month, you can specify only a single day.",
                }),
              ]),
            ),
            OccurrenceRelativeToEnd: Type.Optional(
              Type.Intersect([
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
                Type.Any({
                  description:
                    "Indicates whether the occurrence is relative to the end of the specified week or month. You can't specify this value with a daily schedule.",
                }),
              ]),
            ),
            OccurrenceUnit: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    "The unit for <code>OccurrenceDays</code> (<code>DayOfWeek</code> or <code>DayOfMonth</code>). This value is required for a monthly schedule. You can't specify <code>DayOfWeek</code> with a weekly schedule. You can't specify this value with a daily schedule.",
                }),
              ]),
            ),
          },
          { description: 'Describes the recurring schedule for a Scheduled Instance.' },
        ),
        Action: Type.Literal('DescribeScheduledInstanceAvailability'),
        Version: Type.Literal('2016-11-15'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DescribeScheduledInstanceAvailability',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
        Action: Type.Literal('DescribeScheduledInstanceAvailability'),
        Version: Type.Literal('2016-11-15'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
