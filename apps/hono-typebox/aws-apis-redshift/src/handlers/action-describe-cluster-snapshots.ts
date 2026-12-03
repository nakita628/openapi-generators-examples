import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StringSchema, SnapshotSortingEntitySchema } from '../components'

export const actionDescribeClusterSnapshotsHandler = new Hono()
  .get(
    '/#Action=DescribeClusterSnapshots',
    tbValidator(
      'query',
      Type.Object({
        ClusterIdentifier: Type.Optional(Type.String({ maxLength: 2147483647 })),
        SnapshotIdentifier: Type.Optional(Type.String({ maxLength: 2147483647 })),
        SnapshotArn: Type.Optional(Type.String({ maxLength: 2147483647 })),
        SnapshotType: Type.Optional(Type.String({ maxLength: 2147483647 })),
        StartTime: Type.Optional(Type.String({ format: 'date-time' })),
        EndTime: Type.Optional(Type.String({ format: 'date-time' })),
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
        Marker: Type.Optional(Type.String({ maxLength: 2147483647 })),
        OwnerAccount: Type.Optional(Type.String({ maxLength: 2147483647 })),
        TagKeys: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        TagValues: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        ClusterExists: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        SortingEntities: Type.Optional(
          Type.Array(Type.Intersect([SnapshotSortingEntitySchema, Type.Any()])),
        ),
        Action: Type.Literal('DescribeClusterSnapshots'),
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
    '/#Action=DescribeClusterSnapshots',
    tbValidator(
      'query',
      Type.Object({
        MaxRecords: Type.Optional(Type.String()),
        Marker: Type.Optional(Type.String()),
        Action: Type.Literal('DescribeClusterSnapshots'),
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
