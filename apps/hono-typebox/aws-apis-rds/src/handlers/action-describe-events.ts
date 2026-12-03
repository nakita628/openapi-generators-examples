import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StringSchema, FilterSchema } from '../components'

export const actionDescribeEventsHandler = new Hono()
  .get(
    '/#Action=DescribeEvents',
    tbValidator(
      'query',
      Type.Object({
        SourceIdentifier: Type.Optional(Type.String()),
        SourceType: Type.Optional(
          Type.Union([
            Type.Literal('db-instance'),
            Type.Literal('db-parameter-group'),
            Type.Literal('db-security-group'),
            Type.Literal('db-snapshot'),
            Type.Literal('db-cluster'),
            Type.Literal('db-cluster-snapshot'),
            Type.Literal('custom-engine-version'),
            Type.Literal('db-proxy'),
            Type.Literal('blue-green-deployment'),
          ]),
        ),
        StartTime: Type.Optional(Type.String({ format: 'date-time' })),
        EndTime: Type.Optional(Type.String({ format: 'date-time' })),
        Duration: Type.Optional(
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
        EventCategories: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        Filters: Type.Optional(Type.Array(Type.Intersect([FilterSchema, Type.Any()]))),
        MaxRecords: Type.Optional(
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
        Marker: Type.Optional(Type.String()),
        Action: Type.Literal('DescribeEvents'),
        Version: Type.Literal('2014-10-31'),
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
        Marker: Type.Optional(Type.String()),
        Action: Type.Literal('DescribeEvents'),
        Version: Type.Literal('2014-10-31'),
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
