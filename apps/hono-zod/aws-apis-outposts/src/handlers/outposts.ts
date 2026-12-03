import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        NextToken: z
          .string()
          .regex(/^(\d+)##(\S+)$/)
          .min(1)
          .max(2048)
          .meta({ description: 'The pagination token.' })
          .exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'The maximum page size.' })
          .exactOptional(),
        LifeCycleStatusFilter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LifeCycleStatusSchema).min(1).max(5),
          )
          .exactOptional(),
        AvailabilityZoneFilter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AvailabilityZoneSchema).min(1).max(5),
          )
          .exactOptional(),
        AvailabilityZoneIdFilter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AvailabilityZoneIdSchema).min(1).max(5),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/outposts',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .regex(/^[\S ]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the Outpost.' }),
        Description: z
          .string()
          .regex(/^[\S ]*$/)
          .min(0)
          .max(1000)
          .meta({ description: 'The description of the Outpost.' })
          .exactOptional(),
        SiteId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
          .min(1)
          .max(255)
          .meta({ description: 'The ID of the site.' }),
        AvailabilityZone: z
          .string()
          .regex(/^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\d+[a-zA-Z]?)?$/)
          .min(1)
          .max(1000)
          .meta({ description: 'The Availability Zone.' })
          .exactOptional(),
        AvailabilityZoneId: z
          .string()
          .regex(/^[a-zA-Z]+\d-[a-zA-Z]+\d$/)
          .min(1)
          .max(255)
          .meta({ description: 'The ID of the Availability Zone.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags to apply to the Outpost.' })
          .exactOptional(),
        SupportedHardwareType: z
          .enum(['RACK', 'SERVER'])
          .meta({ description: ' The type of hardware for this Outpost. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/:OutpostId',
    sValidator(
      'param',
      z.object({
        OutpostId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/outposts/:OutpostId',
    sValidator(
      'param',
      z.object({
        OutpostId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/outposts/:OutpostId',
    sValidator(
      'param',
      z.object({
        OutpostId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .regex(/^[\S ]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the Outpost.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/^[\S ]*$/)
          .min(0)
          .max(1000)
          .meta({ description: 'The description of the Outpost.' })
          .exactOptional(),
        SupportedHardwareType: z
          .enum(['RACK', 'SERVER'])
          .meta({ description: ' The type of hardware for this Outpost. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/:OutpostId/instanceTypes',
    sValidator(
      'param',
      z.object({
        OutpostId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180),
      }),
    ),
    sValidator(
      'query',
      z.object({
        NextToken: z
          .string()
          .regex(/^(\d+)##(\S+)$/)
          .min(1)
          .max(2048)
          .meta({ description: 'The pagination token.' })
          .exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'The maximum page size.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/:OutpostId/assets',
    sValidator(
      'param',
      z.object({
        OutpostId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180),
      }),
    ),
    sValidator(
      'query',
      z.object({
        HostIdFilter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(HostIdSchema),
          )
          .exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'The maximum page size.' })
          .exactOptional(),
        NextToken: z
          .string()
          .regex(/^(\d+)##(\S+)$/)
          .min(1)
          .max(2048)
          .meta({ description: 'The pagination token.' })
          .exactOptional(),
        StatusFilter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AssetStateSchema).min(1).max(2),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
