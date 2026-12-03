import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const actionDescribeEventsHandler = new Hono()
  .get(
    '/#Action=DescribeEvents',
    tbValidator(
      'query',
      Type.Object({
        ApplicationName: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
        VersionLabel: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
        TemplateName: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
        EnvironmentId: Type.Optional(Type.String()),
        EnvironmentName: Type.Optional(Type.String({ minLength: 4, maxLength: 40 })),
        PlatformArn: Type.Optional(Type.String()),
        RequestId: Type.Optional(Type.String()),
        Severity: Type.Optional(
          Type.Union([
            Type.Literal('TRACE'),
            Type.Literal('DEBUG'),
            Type.Literal('INFO'),
            Type.Literal('WARN'),
            Type.Literal('ERROR'),
            Type.Literal('FATAL'),
          ]),
        ),
        StartTime: Type.Optional(Type.String({ format: 'date-time' })),
        EndTime: Type.Optional(Type.String({ format: 'date-time' })),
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        NextToken: Type.Optional(Type.String()),
        Action: Type.Literal('DescribeEvents'),
        Version: Type.Literal('2010-12-01'),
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
    '/#Action=DescribeEvents',
    tbValidator(
      'query',
      Type.Object({
        MaxRecords: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
        Action: Type.Literal('DescribeEvents'),
        Version: Type.Literal('2010-12-01'),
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
