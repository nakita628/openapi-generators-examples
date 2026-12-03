import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagValueSchema,
  HostIdSchema,
  AssetStateSchema,
  LifeCycleStatusSchema,
  AvailabilityZoneSchema,
  AvailabilityZoneIdSchema,
} from '../components'

export const outpostsHandler = new Hono()
  .get(
    '/outposts',
    tbValidator(
      'query',
      Type.Object({
        NextToken: Type.Optional(
          Type.String({
            pattern: '^(\\d+)##(\\S+)$',
            minLength: 1,
            maxLength: 2048,
            description: 'The pagination token.',
          }),
        ),
        MaxResults: Type.Optional(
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
        LifeCycleStatusFilter: Type.Optional(
          Type.Array(LifeCycleStatusSchema, { minItems: 1, maxItems: 5 }),
        ),
        AvailabilityZoneFilter: Type.Optional(
          Type.Array(AvailabilityZoneSchema, { minItems: 1, maxItems: 5 }),
        ),
        AvailabilityZoneIdFilter: Type.Optional(
          Type.Array(AvailabilityZoneIdSchema, { minItems: 1, maxItems: 5 }),
        ),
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
    '/outposts',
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
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          pattern: '^[\\S ]+$',
          minLength: 1,
          maxLength: 255,
          description: 'The name of the Outpost.',
        }),
        Description: Type.Optional(
          Type.String({
            pattern: '^[\\S ]*$',
            minLength: 0,
            maxLength: 1000,
            description: 'The description of the Outpost.',
          }),
        ),
        SiteId: Type.String({
          pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site/)?(os-[a-f0-9]{17})$',
          minLength: 1,
          maxLength: 255,
          description: 'The ID of the site.',
        }),
        AvailabilityZone: Type.Optional(
          Type.String({
            pattern: '^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\\d+[a-zA-Z]?)?$',
            minLength: 1,
            maxLength: 1000,
            description: 'The Availability Zone.',
          }),
        ),
        AvailabilityZoneId: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z]+\\d-[a-zA-Z]+\\d$',
            minLength: 1,
            maxLength: 255,
            description: 'The ID of the Availability Zone.',
          }),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description: 'The tags to apply to the Outpost.',
          }),
        ),
        SupportedHardwareType: Type.Optional(
          Type.Union([Type.Literal('RACK'), Type.Literal('SERVER')], {
            description: ' The type of hardware for this Outpost. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/:OutpostId',
    tbValidator(
      'param',
      Type.Object({
        OutpostId: Type.String({
          pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/)?op-[a-f0-9]{17}$',
          minLength: 1,
          maxLength: 180,
        }),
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
  .delete(
    '/outposts/:OutpostId',
    tbValidator(
      'param',
      Type.Object({
        OutpostId: Type.String({
          pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/)?op-[a-f0-9]{17}$',
          minLength: 1,
          maxLength: 180,
        }),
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
  .patch(
    '/outposts/:OutpostId',
    tbValidator(
      'param',
      Type.Object({
        OutpostId: Type.String({
          pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/)?op-[a-f0-9]{17}$',
          minLength: 1,
          maxLength: 180,
        }),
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
    tbValidator(
      'json',
      Type.Object({
        Name: Type.Optional(
          Type.String({
            pattern: '^[\\S ]+$',
            minLength: 1,
            maxLength: 255,
            description: 'The name of the Outpost.',
          }),
        ),
        Description: Type.Optional(
          Type.String({
            pattern: '^[\\S ]*$',
            minLength: 0,
            maxLength: 1000,
            description: 'The description of the Outpost.',
          }),
        ),
        SupportedHardwareType: Type.Optional(
          Type.Union([Type.Literal('RACK'), Type.Literal('SERVER')], {
            description: ' The type of hardware for this Outpost. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/:OutpostId/instanceTypes',
    tbValidator(
      'param',
      Type.Object({
        OutpostId: Type.String({
          pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/)?op-[a-f0-9]{17}$',
          minLength: 1,
          maxLength: 180,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        NextToken: Type.Optional(
          Type.String({
            pattern: '^(\\d+)##(\\S+)$',
            minLength: 1,
            maxLength: 2048,
            description: 'The pagination token.',
          }),
        ),
        MaxResults: Type.Optional(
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
  .get(
    '/outposts/:OutpostId/assets',
    tbValidator(
      'param',
      Type.Object({
        OutpostId: Type.String({
          pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/)?op-[a-f0-9]{17}$',
          minLength: 1,
          maxLength: 180,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        HostIdFilter: Type.Optional(Type.Array(HostIdSchema)),
        MaxResults: Type.Optional(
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
        NextToken: Type.Optional(
          Type.String({
            pattern: '^(\\d+)##(\\S+)$',
            minLength: 1,
            maxLength: 2048,
            description: 'The pagination token.',
          }),
        ),
        StatusFilter: Type.Optional(Type.Array(AssetStateSchema, { minItems: 1, maxItems: 2 })),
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
