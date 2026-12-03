import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TrackingCategoriesSchema,
  TrackingCategorySchema,
  TrackingOptionSchema,
  TrackingOptionsSchema,
} from '../components'

const t = initTRPC.create()

export const TrackingCategoriesRouter = t.router({
  getTrackingCategories: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string', 'includeArchived?': 'boolean' }))
    .output(TrackingCategoriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTrackingCategories: t.procedure
    .input(TrackingCategorySchema)
    .output(TrackingCategoriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingCategoriesTrackingCategoryID: t.procedure
    .input(type({ TrackingCategoryID: 'string.uuid' }))
    .output(TrackingCategoriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingCategoriesTrackingCategoryID: t.procedure
    .input(
      type({
        TrackingCategoryID: 'string.uuid',
        'TrackingOptionID?': type('string.uuid').describe(
          'The Xero identifier for a tracking option e.g. dc54c220-0140-495a-b925-3246adc0075f',
        ),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the tracking category e.g. Department, Region (max length = 100)'),
        'Option?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The option name of the tracking option e.g. East, West (max length = 100)'),
        'Status?': type("'ACTIVE' | 'ARCHIVED' | 'DELETED'").describe(
          'The status of a tracking category',
        ),
        'Options?': type(TrackingOptionSchema).array().describe('See Tracking Options'),
      }),
    )
    .output(TrackingCategoriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTrackingCategoriesTrackingCategoryID: t.procedure
    .input(type({ TrackingCategoryID: 'string.uuid' }))
    .output(TrackingCategoriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTrackingCategoriesTrackingCategoryIDOptions: t.procedure
    .input(
      type({
        TrackingCategoryID: 'string.uuid',
        'TrackingOptionID?': type('string.uuid').describe(
          'The Xero identifier for a tracking option e.g. ae777a87-5ef3-4fa0-a4f0-d10e1f13073a',
        ),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the tracking option e.g. Marketing, East (max length = 100)'),
        'Status?': type("'ACTIVE' | 'ARCHIVED' | 'DELETED'").describe(
          'The status of a tracking option',
        ),
      }),
    )
    .output(TrackingOptionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID: t.procedure
    .input(
      type({
        TrackingCategoryID: 'string.uuid',
        TrackingOptionID: 'string.uuid',
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the tracking option e.g. Marketing, East (max length = 100)'),
        'Status?': type("'ACTIVE' | 'ARCHIVED' | 'DELETED'").describe(
          'The status of a tracking option',
        ),
      }),
    )
    .output(TrackingOptionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID: t.procedure
    .input(type({ TrackingCategoryID: 'string.uuid', TrackingOptionID: 'string.uuid' }))
    .output(TrackingOptionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
