import { t, type UnwrapSchema } from 'elysia'
import {
  CursorPaginationSchema,
  ImpactSchema,
  LiveListResponseSchema,
  StatusDashboardSchema,
} from '../../components/schemas'

export const StatusDashboardsModel = {
  listStatusDashboardsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  listStatusDashboardsResponse200: t.Intersect([
    CursorPaginationSchema,
    t.Object({ status_dashboards: t.Optional(t.Array(StatusDashboardSchema)) }),
  ]),
  listStatusDashboardsResponse401: t.Unknown(),
  listStatusDashboardsResponse403: t.Unknown(),
  listStatusDashboardsResponse429: t.Unknown(),
  getStatusDashboardByIdParams: t.Object({ id: t.String() }),
  getStatusDashboardByIdHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getStatusDashboardByIdResponse200: t.Object({
    status_dashboard: t.Optional(StatusDashboardSchema),
  }),
  getStatusDashboardByIdResponse400: t.Unknown(),
  getStatusDashboardByIdResponse401: t.Unknown(),
  getStatusDashboardByIdResponse403: t.Unknown(),
  getStatusDashboardByIdResponse422: t.Unknown(),
  getStatusDashboardByIdResponse429: t.Unknown(),
  getStatusDashboardServiceImpactsByIdParams: t.Object({ id: t.String() }),
  getStatusDashboardServiceImpactsByIdQuery: t.Object({
    'additional_fields[]': t.Optional(
      t.UnionEnum(['services.highest_impacting_priority', 'total_impacted_count'], {
        default: undefined,
      }),
    ),
  }),
  getStatusDashboardServiceImpactsByIdHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getStatusDashboardServiceImpactsByIdResponse200: t.Intersect([
    LiveListResponseSchema,
    t.Object({ services: t.Optional(t.Array(ImpactSchema)) }),
    t.Object({
      additional_fields: t.Optional(
        t.Object({ total_impacted_count: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
      ),
    }),
  ]),
  getStatusDashboardServiceImpactsByIdResponse400: t.Unknown(),
  getStatusDashboardServiceImpactsByIdResponse401: t.Unknown(),
  getStatusDashboardServiceImpactsByIdResponse403: t.Unknown(),
  getStatusDashboardServiceImpactsByIdResponse422: t.Unknown(),
  getStatusDashboardServiceImpactsByIdResponse429: t.Unknown(),
  getStatusDashboardByUrlSlugParams: t.Object({ url_slug: t.String() }),
  getStatusDashboardByUrlSlugHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getStatusDashboardByUrlSlugResponse200: t.Object({
    status_dashboard: t.Optional(StatusDashboardSchema),
  }),
  getStatusDashboardByUrlSlugResponse400: t.Unknown(),
  getStatusDashboardByUrlSlugResponse401: t.Unknown(),
  getStatusDashboardByUrlSlugResponse403: t.Unknown(),
  getStatusDashboardByUrlSlugResponse422: t.Unknown(),
  getStatusDashboardByUrlSlugResponse429: t.Unknown(),
  getStatusDashboardServiceImpactsByUrlSlugParams: t.Object({ url_slug: t.String() }),
  getStatusDashboardServiceImpactsByUrlSlugQuery: t.Object({
    'additional_fields[]': t.Optional(
      t.UnionEnum(['services.highest_impacting_priority', 'total_impacted_count'], {
        default: undefined,
      }),
    ),
  }),
  getStatusDashboardServiceImpactsByUrlSlugHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getStatusDashboardServiceImpactsByUrlSlugResponse200: t.Intersect([
    LiveListResponseSchema,
    t.Object({ services: t.Optional(t.Array(ImpactSchema)) }),
    t.Object({
      additional_fields: t.Optional(
        t.Object({ total_impacted_count: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
      ),
    }),
  ]),
  getStatusDashboardServiceImpactsByUrlSlugResponse400: t.Unknown(),
  getStatusDashboardServiceImpactsByUrlSlugResponse401: t.Unknown(),
  getStatusDashboardServiceImpactsByUrlSlugResponse403: t.Unknown(),
  getStatusDashboardServiceImpactsByUrlSlugResponse422: t.Unknown(),
  getStatusDashboardServiceImpactsByUrlSlugResponse429: t.Unknown(),
} as const

export type StatusDashboardsModel = {
  [k in keyof typeof StatusDashboardsModel]: UnwrapSchema<(typeof StatusDashboardsModel)[k]>
}
