import { t, type UnwrapSchema } from 'elysia'

export const CanvasModel = {
  canvasDataSeriesAnalyticsQuery: t.Object({
    canvas_id: t.Optional(t.String({ example: '{{canvas_id}}' })),
    ending_at: t.Optional(t.String({ example: '2018-05-30T23:59:59-5:00' })),
    starting_at: t.Optional(t.String({ example: '2018-05-28T23:59:59-5:00' })),
    length: t.Optional(t.String({ example: '10' })),
    include_variant_breakdown: t.Optional(t.String({ example: 'true' })),
    include_step_breakdown: t.Optional(t.String({ example: 'true' })),
    include_deleted_step_data: t.Optional(t.String({ example: 'true' })),
  }),
  canvasDataAnalyticsSummaryQuery: t.Object({
    canvas_id: t.Optional(t.String({ example: '{{canvas_id}}' })),
    ending_at: t.Optional(t.String({ example: '2018-05-30T23:59:59-5:00' })),
    starting_at: t.Optional(t.String({ example: '2018-05-28T23:59:59-5:00' })),
    length: t.Optional(t.String({ example: '5' })),
    include_variant_breakdown: t.Optional(t.String({ example: 'true' })),
    include_step_breakdown: t.Optional(t.String({ example: 'true' })),
    include_deleted_step_data: t.Optional(t.String({ example: 'true' })),
  }),
  canvasDetailsQuery: t.Object({
    canvas_id: t.Optional(t.String({ example: '{{canvas_identifier}}' })),
  }),
  canvasListQuery: t.Object({
    page: t.Optional(t.String({ example: '1' })),
    include_archived: t.Optional(t.String({ example: 'false' })),
    sort_direction: t.Optional(t.String({ example: 'desc' })),
    'last_edit.time[gt]': t.Optional(t.String({ example: '2020-06-28T23:59:59-5:00' })),
  }),
  scheduleApiTriggeredCanvasesBody: t.Object({
    audience: t.Optional(
      t.Object({
        AND: t.Optional(
          t.Array(
            t.Object({
              custom_attribute: t.Optional(
                t.Object({
                  comparison: t.Optional(t.String({ example: 'equals' })),
                  custom_attribute_name: t.Optional(t.String({ example: 'eye_color' })),
                  value: t.Optional(t.String({ example: 'blue' })),
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    broadcast: t.Optional(t.Boolean({ example: false })),
    canvas_entry_properties: t.Optional(t.Object({})),
    canvas_id: t.Optional(t.String({ example: 'canvas_identifier' })),
    recipients: t.Optional(
      t.Array(
        t.Object({
          canvas_entry_properties: t.Optional(t.Object({})),
          external_user_id: t.Optional(t.String({ example: 'external_user_identifier' })),
          trigger_properties: t.Optional(t.String({ example: '' })),
          user_alias: t.Optional(t.String({ example: 'example_alias' })),
        }),
      ),
    ),
    schedule: t.Optional(
      t.Object({
        at_optimal_time: t.Optional(t.Boolean({ example: false })),
        in_local_time: t.Optional(t.Boolean({ example: false })),
        time: t.Optional(t.String({ example: '' })),
      }),
    ),
  }),
} as const

export type CanvasModel = { [k in keyof typeof CanvasModel]: UnwrapSchema<(typeof CanvasModel)[k]> }
