import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { NodeConfigurationOptionsFilterSchema } from '../components'

export const actionDescribeNodeConfigurationOptionsHandler = new Hono()
  .get(
    '/#Action=DescribeNodeConfigurationOptions',
    tbValidator(
      'query',
      Type.Object({
        ActionType: Type.Union([
          Type.Literal('restore-cluster'),
          Type.Literal('recommend-node-config'),
          Type.Literal('resize-cluster'),
        ]),
        ClusterIdentifier: Type.Optional(Type.String({ maxLength: 2147483647 })),
        SnapshotIdentifier: Type.Optional(Type.String({ maxLength: 2147483647 })),
        SnapshotArn: Type.Optional(Type.String({ maxLength: 2147483647 })),
        OwnerAccount: Type.Optional(Type.String({ maxLength: 2147483647 })),
        Filter: Type.Optional(
          Type.Array(Type.Intersect([NodeConfigurationOptionsFilterSchema, Type.Any()])),
        ),
        Marker: Type.Optional(Type.String({ maxLength: 2147483647 })),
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
        Action: Type.Literal('DescribeNodeConfigurationOptions'),
        Version: Type.Literal('2012-12-01'),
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
    '/#Action=DescribeNodeConfigurationOptions',
    tbValidator(
      'query',
      Type.Object({
        MaxRecords: Type.Optional(Type.String()),
        Marker: Type.Optional(Type.String()),
        Action: Type.Literal('DescribeNodeConfigurationOptions'),
        Version: Type.Literal('2012-12-01'),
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
