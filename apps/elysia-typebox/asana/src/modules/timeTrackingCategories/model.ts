import { t, type UnwrapSchema } from 'elysia'
import {
  EmptyResponseSchema,
  NextPageSchema,
  TimeTrackingCategoryCompactSchema,
  TimeTrackingCategoryCreateRequestSchema,
  TimeTrackingCategoryResponseSchema,
  TimeTrackingCategoryUpdateRequestSchema,
  TimeTrackingEntryCompactSchema,
} from '../../components/schemas'

export const TimeTrackingCategoriesModel = {
  getTimeTrackingCategoryParams: t.Object({ time_tracking_category_gid: t.String() }),
  getTimeTrackingCategoryQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(t.UnionEnum(['color', 'is_archived', 'name'], { default: undefined })),
    ),
  }),
  getTimeTrackingCategoryResponse200: t.Object({
    data: t.Optional(TimeTrackingCategoryResponseSchema),
  }),
  updateTimeTrackingCategoryParams: t.Object({ time_tracking_category_gid: t.String() }),
  updateTimeTrackingCategoryQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(t.UnionEnum(['color', 'is_archived', 'name'], { default: undefined })),
    ),
  }),
  updateTimeTrackingCategoryBody: t.Object({
    data: t.Optional(TimeTrackingCategoryUpdateRequestSchema),
  }),
  updateTimeTrackingCategoryResponse200: t.Object({
    data: t.Optional(TimeTrackingCategoryResponseSchema),
  }),
  deleteTimeTrackingCategoryParams: t.Object({ time_tracking_category_gid: t.String() }),
  deleteTimeTrackingCategoryQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  deleteTimeTrackingCategoryResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
  getTimeTrackingEntriesForTimeTrackingCategoryParams: t.Object({
    time_tracking_category_gid: t.String(),
  }),
  getTimeTrackingEntriesForTimeTrackingCategoryQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    start_date: t.Optional(t.Date()),
    end_date: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.String()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'assignee',
            'assignee.name',
            'attributable_to',
            'attributable_to.name',
            'attributable_to.resource_subtype',
            'categories',
            'categories.color',
            'categories.name',
            'created_by',
            'created_by.name',
            'duration_minutes',
            'entered_on',
            'offset',
            'path',
            'uri',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getTimeTrackingEntriesForTimeTrackingCategoryResponse200: t.Object({
    data: t.Optional(t.Array(TimeTrackingEntryCompactSchema)),
    next_page: t.Optional(NextPageSchema),
  }),
  getTimeTrackingCategoriesQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    workspace: t.String(),
    is_archived: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.String()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(['color', 'is_archived', 'name', 'offset', 'path', 'uri'], {
          default: undefined,
        }),
      ),
    ),
  }),
  getTimeTrackingCategoriesResponse200: t.Object({
    data: t.Optional(t.Array(TimeTrackingCategoryCompactSchema)),
    next_page: t.Optional(NextPageSchema),
  }),
  createTimeTrackingCategoryQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(t.UnionEnum(['color', 'is_archived', 'name'], { default: undefined })),
    ),
  }),
  createTimeTrackingCategoryBody: t.Object({
    data: t.Optional(TimeTrackingCategoryCreateRequestSchema),
  }),
  createTimeTrackingCategoryResponse201: t.Object({
    data: t.Optional(TimeTrackingCategoryResponseSchema),
  }),
} as const

export type TimeTrackingCategoriesModel = {
  [k in keyof typeof TimeTrackingCategoriesModel]: UnwrapSchema<
    (typeof TimeTrackingCategoriesModel)[k]
  >
}
