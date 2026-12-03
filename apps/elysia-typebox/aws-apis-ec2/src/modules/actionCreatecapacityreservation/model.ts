import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatecapacityreservationModel = {
  GET_CreateCapacityReservationQuery: t.Object({
    ClientToken: t.Optional(t.String()),
    InstanceType: t.String(),
    InstancePlatform: t.UnionEnum(
      [
        'Linux/UNIX',
        'Red Hat Enterprise Linux',
        'SUSE Linux',
        'Windows',
        'Windows with SQL Server',
        'Windows with SQL Server Enterprise',
        'Windows with SQL Server Standard',
        'Windows with SQL Server Web',
        'Linux with SQL Server Standard',
        'Linux with SQL Server Web',
        'Linux with SQL Server Enterprise',
        'RHEL with SQL Server Standard',
        'RHEL with SQL Server Enterprise',
        'RHEL with SQL Server Web',
        'RHEL with HA',
        'RHEL with HA and SQL Server Standard',
        'RHEL with HA and SQL Server Enterprise',
      ],
      { default: undefined },
    ),
    AvailabilityZone: t.Optional(t.String()),
    AvailabilityZoneId: t.Optional(t.String()),
    Tenancy: t.Optional(t.UnionEnum(['default', 'dedicated'], { default: undefined })),
    InstanceCount: t.Integer({ maximum: 9007199254740991 }),
    EbsOptimized: t.Optional(t.Boolean()),
    EphemeralStorage: t.Optional(t.Boolean()),
    EndDate: t.Optional(t.Date()),
    EndDateType: t.Optional(t.UnionEnum(['unlimited', 'limited'], { default: undefined })),
    InstanceMatchCriteria: t.Optional(t.UnionEnum(['open', 'targeted'], { default: undefined })),
    TagSpecifications: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    OutpostArn: t.Optional(
      t.String({
        pattern: '^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/op-[a-f0-9]{17}$',
      }),
    ),
    PlacementGroupArn: t.Optional(
      t.String({
        pattern:
          '^arn:aws([a-z-]+)?:ec2:[a-z\\d-]+:\\d{12}:placement-group/([^\\s].+[^\\s]){1,255}$',
      }),
    ),
    Action: t.Literal('CreateCapacityReservation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateCapacityReservationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateCapacityReservationQuery: t.Object({
    Action: t.Literal('CreateCapacityReservation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateCapacityReservationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatecapacityreservationModel = {
  [k in keyof typeof ActionCreatecapacityreservationModel]: UnwrapSchema<
    (typeof ActionCreatecapacityreservationModel)[k]
  >
}
