import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AlarmTypeSchema } from '../components'

export const actionDescribeAlarmHistoryHandler = new Hono()
  .get(
    '/#Action=DescribeAlarmHistory',
    tbValidator(
      'query',
      Type.Object({
        AlarmName: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
        AlarmTypes: Type.Optional(Type.Array(AlarmTypeSchema)),
        HistoryItemType: Type.Optional(
          Type.Union([
            Type.Literal('ConfigurationUpdate'),
            Type.Literal('StateUpdate'),
            Type.Literal('Action'),
          ]),
        ),
        StartDate: Type.Optional(Type.String({ format: 'date-time' })),
        EndDate: Type.Optional(Type.String({ format: 'date-time' })),
        MaxRecords: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        NextToken: Type.Optional(Type.String()),
        ScanBy: Type.Optional(
          Type.Union([Type.Literal('TimestampDescending'), Type.Literal('TimestampAscending')]),
        ),
        Action: Type.Literal('DescribeAlarmHistory'),
        Version: Type.Literal('2010-08-01'),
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
    '/#Action=DescribeAlarmHistory',
    tbValidator(
      'query',
      Type.Object({
        MaxRecords: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
        Action: Type.Literal('DescribeAlarmHistory'),
        Version: Type.Literal('2010-08-01'),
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
