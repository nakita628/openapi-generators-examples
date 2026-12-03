import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ReshardingConfigurationSchema, AllowedNodeGroupIdSchema } from '../components'

export const actionModifyReplicationGroupShardConfigurationHandler = new Hono()
  .get(
    '/#Action=ModifyReplicationGroupShardConfiguration',
    tbValidator(
      'query',
      Type.Object({
        ReplicationGroupId: Type.String(),
        NodeGroupCount: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ApplyImmediately: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        ReshardingConfiguration: Type.Optional(
          Type.Array(Type.Intersect([ReshardingConfigurationSchema, Type.Any()])),
        ),
        NodeGroupsToRemove: Type.Optional(
          Type.Array(Type.Intersect([AllowedNodeGroupIdSchema, Type.Any()])),
        ),
        NodeGroupsToRetain: Type.Optional(
          Type.Array(Type.Intersect([AllowedNodeGroupIdSchema, Type.Any()])),
        ),
        Action: Type.Literal('ModifyReplicationGroupShardConfiguration'),
        Version: Type.Literal('2015-02-02'),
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
    '/#Action=ModifyReplicationGroupShardConfiguration',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('ModifyReplicationGroupShardConfiguration'),
        Version: Type.Literal('2015-02-02'),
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
