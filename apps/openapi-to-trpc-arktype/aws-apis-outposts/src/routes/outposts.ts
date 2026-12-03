import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssetStateSchema,
  AvailabilityZoneIdSchema,
  AvailabilityZoneSchema,
  CreateOutpostOutputSchema,
  DeleteOutpostOutputSchema,
  GetOutpostInstanceTypesOutputSchema,
  GetOutpostOutputSchema,
  HostIdSchema,
  LifeCycleStatusSchema,
  ListAssetsOutputSchema,
  ListOutpostsOutputSchema,
  TagValueSchema,
  UpdateOutpostOutputSchema,
} from '../components'

const t = initTRPC.create()

export const outpostsRouter = t.router({
  getOutposts: t.procedure
    .input(
      type({
        'NextToken?': type('string')
          .and(/^(\d+)##(\S+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The pagination token.'),
        'MaxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'The maximum page size.',
        ),
        'LifeCycleStatusFilter?': type(type(LifeCycleStatusSchema).array()).and(
          type('1 <= unknown[] <= 5'),
        ),
        'AvailabilityZoneFilter?': type(type(AvailabilityZoneSchema).array()).and(
          type('1 <= unknown[] <= 5'),
        ),
        'AvailabilityZoneIdFilter?': type(type(AvailabilityZoneIdSchema).array()).and(
          type('1 <= unknown[] <= 5'),
        ),
      }),
    )
    .output(ListOutpostsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOutposts: t.procedure
    .input(
      type({
        Name: type('string')
          .and(/^[\S ]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the Outpost.'),
        'Description?': type('string')
          .and(/^[\S ]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The description of the Outpost.'),
        SiteId: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID of the site.'),
        'AvailabilityZone?': type('string')
          .and(/^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\d+[a-zA-Z]?)?$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The Availability Zone.'),
        'AvailabilityZoneId?': type('string')
          .and(/^[a-zA-Z]+\d-[a-zA-Z]+\d$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID of the Availability Zone.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe('The tags to apply to the Outpost.'),
        'SupportedHardwareType?': type("'RACK' | 'SERVER'").describe(
          ' The type of hardware for this Outpost. ',
        ),
      }),
    )
    .output(CreateOutpostOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsOutpostId: t.procedure
    .input(
      type({
        OutpostId: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
      }),
    )
    .output(GetOutpostOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOutpostsOutpostId: t.procedure
    .input(
      type({
        OutpostId: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
      }),
    )
    .output(DeleteOutpostOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOutpostsOutpostId: t.procedure
    .input(
      type({
        OutpostId: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
        'Name?': type('string')
          .and(/^[\S ]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the Outpost.'),
        'Description?': type('string')
          .and(/^[\S ]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The description of the Outpost.'),
        'SupportedHardwareType?': type("'RACK' | 'SERVER'").describe(
          ' The type of hardware for this Outpost. ',
        ),
      }),
    )
    .output(UpdateOutpostOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsOutpostIdInstanceTypes: t.procedure
    .input(
      type({
        OutpostId: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
        'NextToken?': type('string')
          .and(/^(\d+)##(\S+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The pagination token.'),
        'MaxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'The maximum page size.',
        ),
      }),
    )
    .output(GetOutpostInstanceTypesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsOutpostIdAssets: t.procedure
    .input(
      type({
        OutpostId: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
        'HostIdFilter?': type(HostIdSchema).array(),
        'MaxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'The maximum page size.',
        ),
        'NextToken?': type('string')
          .and(/^(\d+)##(\S+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The pagination token.'),
        'StatusFilter?': type(type(AssetStateSchema).array()).and(type('1 <= unknown[] <= 2')),
      }),
    )
    .output(ListAssetsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
