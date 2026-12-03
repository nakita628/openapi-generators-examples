import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StringSchema, TagSchema } from '../components'

export const actionCreateClusterHandler = new Hono()
  .get(
    '/#Action=CreateCluster',
    tbValidator(
      'query',
      Type.Object({
        DBName: Type.Optional(Type.String({ maxLength: 2147483647 })),
        ClusterIdentifier: Type.String({ maxLength: 2147483647 }),
        ClusterType: Type.Optional(Type.String({ maxLength: 2147483647 })),
        NodeType: Type.String({ maxLength: 2147483647 }),
        MasterUsername: Type.String({ maxLength: 2147483647 }),
        MasterUserPassword: Type.String({ maxLength: 2147483647 }),
        ClusterSecurityGroups: Type.Optional(
          Type.Array(Type.Intersect([StringSchema, Type.Any()])),
        ),
        VpcSecurityGroupIds: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        ClusterSubnetGroupName: Type.Optional(Type.String({ maxLength: 2147483647 })),
        AvailabilityZone: Type.Optional(Type.String({ maxLength: 2147483647 })),
        PreferredMaintenanceWindow: Type.Optional(Type.String({ maxLength: 2147483647 })),
        ClusterParameterGroupName: Type.Optional(Type.String({ maxLength: 2147483647 })),
        AutomatedSnapshotRetentionPeriod: Type.Optional(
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
        ManualSnapshotRetentionPeriod: Type.Optional(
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
        Port: Type.Optional(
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
        ClusterVersion: Type.Optional(Type.String({ maxLength: 2147483647 })),
        AllowVersionUpgrade: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        NumberOfNodes: Type.Optional(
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
        PubliclyAccessible: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        Encrypted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        HsmClientCertificateIdentifier: Type.Optional(Type.String({ maxLength: 2147483647 })),
        HsmConfigurationIdentifier: Type.Optional(Type.String({ maxLength: 2147483647 })),
        ElasticIp: Type.Optional(Type.String({ maxLength: 2147483647 })),
        Tags: Type.Optional(Type.Array(Type.Intersect([TagSchema, Type.Any()]))),
        KmsKeyId: Type.Optional(Type.String({ maxLength: 2147483647 })),
        EnhancedVpcRouting: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        AdditionalInfo: Type.Optional(Type.String({ maxLength: 2147483647 })),
        IamRoles: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        MaintenanceTrackName: Type.Optional(Type.String({ maxLength: 2147483647 })),
        SnapshotScheduleIdentifier: Type.Optional(Type.String({ maxLength: 2147483647 })),
        AvailabilityZoneRelocation: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        AquaConfigurationStatus: Type.Optional(
          Type.Union([Type.Literal('enabled'), Type.Literal('disabled'), Type.Literal('auto')]),
        ),
        DefaultIamRoleArn: Type.Optional(Type.String({ maxLength: 2147483647 })),
        LoadSampleData: Type.Optional(Type.String({ maxLength: 2147483647 })),
        Action: Type.Literal('CreateCluster'),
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
    '/#Action=CreateCluster',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('CreateCluster'), Version: Type.Literal('2012-12-01') }),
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
