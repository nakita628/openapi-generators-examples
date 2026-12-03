import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const canvasRouter = t.router({
  getCanvasDataSeries: t.procedure
    .input(
      type({
        'canvas_id?': 'string',
        'ending_at?': 'string',
        'starting_at?': 'string',
        'length?': 'string',
        'include_variant_breakdown?': 'string',
        'include_step_breakdown?': 'string',
        'include_deleted_step_data?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCanvasDataSummary: t.procedure
    .input(
      type({
        'canvas_id?': 'string',
        'ending_at?': 'string',
        'starting_at?': 'string',
        'length?': 'string',
        'include_variant_breakdown?': 'string',
        'include_step_breakdown?': 'string',
        'include_deleted_step_data?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCanvasDetails: t.procedure.input(type({ 'canvas_id?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCanvasList: t.procedure
    .input(
      type({
        'page?': 'string',
        'include_archived?': 'string',
        'sort_direction?': 'string',
        'last_edit.time[gt]?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCanvasTriggerScheduleCreate: t.procedure
    .input(
      type({
        'audience?': type({
          'AND?': type(
            type({
              'custom_attribute?': type({
                'comparison?': 'string',
                'custom_attribute_name?': 'string',
                'value?': 'string',
              }),
            }),
          ).array(),
        }),
        'broadcast?': 'boolean',
        'canvas_entry_properties?': type({}),
        'canvas_id?': 'string',
        'recipients?': type(
          type({
            'canvas_entry_properties?': type({}),
            'external_user_id?': 'string',
            'trigger_properties?': 'string',
            'user_alias?': 'string',
          }),
        ).array(),
        'schedule?': type({
          'at_optimal_time?': 'boolean',
          'in_local_time?': 'boolean',
          'time?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
