import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const actionRestoreTableFromClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=RestoreTableFromClusterSnapshot',
    tbValidator(
      'query',
      Type.Object({
        ClusterIdentifier: Type.String({ maxLength: 2147483647 }),
        SnapshotIdentifier: Type.String({ maxLength: 2147483647 }),
        SourceDatabaseName: Type.String({ maxLength: 2147483647 }),
        SourceSchemaName: Type.Optional(Type.String({ maxLength: 2147483647 })),
        SourceTableName: Type.String({ maxLength: 2147483647 }),
        TargetDatabaseName: Type.Optional(Type.String({ maxLength: 2147483647 })),
        TargetSchemaName: Type.Optional(Type.String({ maxLength: 2147483647 })),
        NewTableName: Type.String({ maxLength: 2147483647 }),
        EnableCaseSensitiveIdentifier: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        Action: Type.Literal('RestoreTableFromClusterSnapshot'),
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
    '/#Action=RestoreTableFromClusterSnapshot',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('RestoreTableFromClusterSnapshot'),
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
