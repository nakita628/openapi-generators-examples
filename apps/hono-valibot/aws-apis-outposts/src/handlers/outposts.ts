import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          NextToken: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(\d+)##(\S+)$/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('The pagination token.'),
          ),
          MaxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('The maximum page size.'),
          ),
          LifeCycleStatusFilter: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(LifeCycleStatusSchema),
            v.minLength(1),
            v.maxLength(5),
          ),
          AvailabilityZoneFilter: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AvailabilityZoneSchema),
            v.minLength(1),
            v.maxLength(5),
          ),
          AvailabilityZoneIdFilter: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AvailabilityZoneIdSchema),
            v.minLength(1),
            v.maxLength(5),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/outposts',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S ]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name of the Outpost.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\S ]*$/), v.minCodePoints(0), v.maxCodePoints(1000)),
            v.description('The description of the Outpost.'),
          ),
        ),
        SiteId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The ID of the site.'),
        ),
        AvailabilityZone: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\d+[a-zA-Z]?)?$/),
              v.minCodePoints(1),
              v.maxCodePoints(1000),
            ),
            v.description('The Availability Zone.'),
          ),
        ),
        AvailabilityZoneId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z]+\d-[a-zA-Z]+\d$/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The ID of the Availability Zone.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags to apply to the Outpost.'),
          ),
        ),
        SupportedHardwareType: v.optional(
          v.pipe(
            v.picklist(['RACK', 'SERVER']),
            v.description(' The type of hardware for this Outpost. '),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/:OutpostId',
    sValidator(
      'param',
      v.object({
        OutpostId: v.pipe(
          v.string(),
          v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
          v.minCodePoints(1),
          v.maxCodePoints(180),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/outposts/:OutpostId',
    sValidator(
      'param',
      v.object({
        OutpostId: v.pipe(
          v.string(),
          v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
          v.minCodePoints(1),
          v.maxCodePoints(180),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/outposts/:OutpostId',
    sValidator(
      'param',
      v.object({
        OutpostId: v.pipe(
          v.string(),
          v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
          v.minCodePoints(1),
          v.maxCodePoints(180),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Name: v.pipe(
            v.pipe(v.string(), v.regex(/^[\S ]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The name of the Outpost.'),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.regex(/^[\S ]*$/), v.minCodePoints(0), v.maxCodePoints(1000)),
            v.description('The description of the Outpost.'),
          ),
          SupportedHardwareType: v.pipe(
            v.picklist(['RACK', 'SERVER']),
            v.description(' The type of hardware for this Outpost. '),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/:OutpostId/instanceTypes',
    sValidator(
      'param',
      v.object({
        OutpostId: v.pipe(
          v.string(),
          v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
          v.minCodePoints(1),
          v.maxCodePoints(180),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          NextToken: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(\d+)##(\S+)$/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('The pagination token.'),
          ),
          MaxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('The maximum page size.'),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/:OutpostId/assets',
    sValidator(
      'param',
      v.object({
        OutpostId: v.pipe(
          v.string(),
          v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
          v.minCodePoints(1),
          v.maxCodePoints(180),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          HostIdFilter: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(HostIdSchema),
          ),
          MaxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('The maximum page size.'),
          ),
          NextToken: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(\d+)##(\S+)$/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('The pagination token.'),
          ),
          StatusFilter: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AssetStateSchema),
            v.minLength(1),
            v.maxLength(2),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
