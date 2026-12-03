import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const OutpostsModel = {
  ListOutpostsQuery: t.Object({
    NextToken: t.Optional(
      t.String({
        pattern: '^(\\d+)##(\\S+)$',
        minLength: 1,
        maxLength: 2048,
        description: 'The pagination token.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, description: 'The maximum page size.' }),
    ),
    LifeCycleStatusFilter: t.Optional(
      t.Array(
        t.String({
          pattern: '^[ A-Za-z]+$',
          minLength: 1,
          maxLength: 20,
          description: 'The life cycle status.',
        }),
        { minItems: 1, maxItems: 5 },
      ),
    ),
    AvailabilityZoneFilter: t.Optional(
      t.Array(
        t.String({
          pattern: '^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\\d+[a-zA-Z]?)?$',
          minLength: 1,
          maxLength: 1000,
          description: 'The Availability Zone.',
        }),
        { minItems: 1, maxItems: 5 },
      ),
    ),
    AvailabilityZoneIdFilter: t.Optional(
      t.Array(
        t.String({
          pattern: '^[a-zA-Z]+\\d-[a-zA-Z]+\\d$',
          minLength: 1,
          maxLength: 255,
          description: 'The ID of the Availability Zone.',
        }),
        { minItems: 1, maxItems: 5 },
      ),
    ),
  }),
  ListOutpostsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateOutpostHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateOutpostBody: t.Object({
    Name: t.String({
      pattern: '^[\\S ]+$',
      minLength: 1,
      maxLength: 255,
      description: 'The name of the Outpost.',
    }),
    Description: t.Optional(
      t.String({
        pattern: '^[\\S ]*$',
        minLength: 0,
        maxLength: 1000,
        description: 'The description of the Outpost.',
      }),
    ),
    SiteId: t.String({
      pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site/)?(os-[a-f0-9]{17})$',
      minLength: 1,
      maxLength: 255,
      description: 'The ID of the site.',
    }),
    AvailabilityZone: t.Optional(
      t.String({
        pattern: '^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\\d+[a-zA-Z]?)?$',
        minLength: 1,
        maxLength: 1000,
        description: 'The Availability Zone.',
      }),
    ),
    AvailabilityZoneId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z]+\\d-[a-zA-Z]+\\d$',
        minLength: 1,
        maxLength: 255,
        description: 'The ID of the Availability Zone.',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'The tags to apply to the Outpost.',
      }),
    ),
    SupportedHardwareType: t.Optional(
      t.UnionEnum(['RACK', 'SERVER'], {
        description: ' The type of hardware for this Outpost. ',
        default: undefined,
      }),
    ),
  }),
  GetOutpostParams: t.Object({
    OutpostId: t.String({
      pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/)?op-[a-f0-9]{17}$',
      minLength: 1,
      maxLength: 180,
    }),
  }),
  GetOutpostHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteOutpostParams: t.Object({
    OutpostId: t.String({
      pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/)?op-[a-f0-9]{17}$',
      minLength: 1,
      maxLength: 180,
    }),
  }),
  DeleteOutpostHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateOutpostParams: t.Object({
    OutpostId: t.String({
      pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/)?op-[a-f0-9]{17}$',
      minLength: 1,
      maxLength: 180,
    }),
  }),
  UpdateOutpostHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateOutpostBody: t.Object({
    Name: t.Optional(
      t.String({
        pattern: '^[\\S ]+$',
        minLength: 1,
        maxLength: 255,
        description: 'The name of the Outpost.',
      }),
    ),
    Description: t.Optional(
      t.String({
        pattern: '^[\\S ]*$',
        minLength: 0,
        maxLength: 1000,
        description: 'The description of the Outpost.',
      }),
    ),
    SupportedHardwareType: t.Optional(
      t.UnionEnum(['RACK', 'SERVER'], {
        description: ' The type of hardware for this Outpost. ',
        default: undefined,
      }),
    ),
  }),
  GetOutpostInstanceTypesParams: t.Object({
    OutpostId: t.String({
      pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/)?op-[a-f0-9]{17}$',
      minLength: 1,
      maxLength: 180,
    }),
  }),
  GetOutpostInstanceTypesQuery: t.Object({
    NextToken: t.Optional(
      t.String({
        pattern: '^(\\d+)##(\\S+)$',
        minLength: 1,
        maxLength: 2048,
        description: 'The pagination token.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, description: 'The maximum page size.' }),
    ),
  }),
  GetOutpostInstanceTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAssetsParams: t.Object({
    OutpostId: t.String({
      pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/)?op-[a-f0-9]{17}$',
      minLength: 1,
      maxLength: 180,
    }),
  }),
  ListAssetsQuery: t.Object({
    HostIdFilter: t.Optional(
      t.Array(t.String({ pattern: '^[A-Za-z0-9-]*$', minLength: 1, maxLength: 50 })),
    ),
    MaxResults: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, description: 'The maximum page size.' }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '^(\\d+)##(\\S+)$',
        minLength: 1,
        maxLength: 2048,
        description: 'The pagination token.',
      }),
    ),
    StatusFilter: t.Optional(
      t.Array(t.UnionEnum(['ACTIVE', 'RETIRING'], { default: undefined }), {
        minItems: 1,
        maxItems: 2,
      }),
    ),
  }),
  ListAssetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type OutpostsModel = {
  [k in keyof typeof OutpostsModel]: UnwrapSchema<(typeof OutpostsModel)[k]>
}
