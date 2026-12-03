import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagSpecificationSchema } from '../components'

export const actionCreateCapacityReservationHandler = new Hono()
  .get(
    '/#Action=CreateCapacityReservation',
    tbValidator(
      'query',
      Type.Object({
        ClientToken: Type.Optional(Type.String()),
        InstanceType: Type.String(),
        InstancePlatform: Type.Union([
          Type.Literal('Linux/UNIX'),
          Type.Literal('Red Hat Enterprise Linux'),
          Type.Literal('SUSE Linux'),
          Type.Literal('Windows'),
          Type.Literal('Windows with SQL Server'),
          Type.Literal('Windows with SQL Server Enterprise'),
          Type.Literal('Windows with SQL Server Standard'),
          Type.Literal('Windows with SQL Server Web'),
          Type.Literal('Linux with SQL Server Standard'),
          Type.Literal('Linux with SQL Server Web'),
          Type.Literal('Linux with SQL Server Enterprise'),
          Type.Literal('RHEL with SQL Server Standard'),
          Type.Literal('RHEL with SQL Server Enterprise'),
          Type.Literal('RHEL with SQL Server Web'),
          Type.Literal('RHEL with HA'),
          Type.Literal('RHEL with HA and SQL Server Standard'),
          Type.Literal('RHEL with HA and SQL Server Enterprise'),
        ]),
        AvailabilityZone: Type.Optional(Type.String()),
        AvailabilityZoneId: Type.Optional(Type.String()),
        Tenancy: Type.Optional(Type.Union([Type.Literal('default'), Type.Literal('dedicated')])),
        InstanceCount: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        EbsOptimized: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        EphemeralStorage: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        EndDate: Type.Optional(Type.String({ format: 'date-time' })),
        EndDateType: Type.Optional(
          Type.Union([Type.Literal('unlimited'), Type.Literal('limited')]),
        ),
        InstanceMatchCriteria: Type.Optional(
          Type.Union([Type.Literal('open'), Type.Literal('targeted')]),
        ),
        TagSpecifications: Type.Optional(
          Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
        ),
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
        OutpostArn: Type.Optional(
          Type.String({
            pattern: '^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/op-[a-f0-9]{17}$',
          }),
        ),
        PlacementGroupArn: Type.Optional(
          Type.String({
            pattern:
              '^arn:aws([a-z-]+)?:ec2:[a-z\\d-]+:\\d{12}:placement-group/([^\\s].+[^\\s]){1,255}$',
          }),
        ),
        Action: Type.Literal('CreateCapacityReservation'),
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
    '/#Action=CreateCapacityReservation',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateCapacityReservation'),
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
