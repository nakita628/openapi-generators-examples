import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  NextPageSchema,
  TimeTrackingCategoryCompactSchema,
  TimeTrackingCategoryCreateRequestSchema,
  TimeTrackingCategoryResponseSchema,
  TimeTrackingCategoryUpdateRequestSchema,
  TimeTrackingEntryCompactSchema,
} from '../components'

const t = initTRPC.create()

export const timeTrackingCategoriesRouter = t.router({
  getTimeTrackingCategoriesTimeTrackingCategoryGid: t.procedure
    .input(
      type({
        time_tracking_category_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type("'color' | 'is_archived' | 'name'").array(),
      }),
    )
    .output(type({ 'data?': TimeTrackingCategoryResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTimeTrackingCategoriesTimeTrackingCategoryGid: t.procedure
    .input(
      type({
        time_tracking_category_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type("'color' | 'is_archived' | 'name'").array(),
        'data?': TimeTrackingCategoryUpdateRequestSchema,
      }),
    )
    .output(type({ 'data?': TimeTrackingCategoryResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTimeTrackingCategoriesTimeTrackingCategoryGid: t.procedure
    .input(type({ time_tracking_category_gid: 'string', 'opt_pretty?': 'boolean' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntries: t.procedure
    .input(
      type({
        time_tracking_category_gid: 'string',
        'opt_pretty?': 'boolean',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'string',
        'opt_fields?': type(
          "'assignee' | 'assignee.name' | 'attributable_to' | 'attributable_to.name' | 'attributable_to.resource_subtype' | 'categories' | 'categories.color' | 'categories.name' | 'created_by' | 'created_by.name' | 'duration_minutes' | 'entered_on' | 'offset' | 'path' | 'uri'",
        ).array(),
      }),
    )
    .output(
      type({ 'data?': type(TimeTrackingEntryCompactSchema).array(), 'next_page?': NextPageSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimeTrackingCategories: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        workspace: 'string',
        'is_archived?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'string',
        'opt_fields?': type("'color' | 'is_archived' | 'name' | 'offset' | 'path' | 'uri'").array(),
      }),
    )
    .output(
      type({
        'data?': type(TimeTrackingCategoryCompactSchema).array(),
        'next_page?': NextPageSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimeTrackingCategories: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': type("'color' | 'is_archived' | 'name'").array(),
        'data?': TimeTrackingCategoryCreateRequestSchema,
      }),
    )
    .output(type({ 'data?': TimeTrackingCategoryResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
