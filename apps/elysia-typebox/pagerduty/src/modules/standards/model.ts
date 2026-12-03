import { t, type UnwrapSchema } from 'elysia'
import {
  StandardSchema,
  StandardAppliedSchema,
  StandardInclusionExclusionSchema,
} from '../../components/schemas'

export const StandardsModel = {
  listStandardsQuery: t.Object({
    active: t.Optional(t.Boolean()),
    resource_type: t.Optional(t.Literal('technical_service')),
  }),
  listStandardsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  listStandardsResponse200: t.Object({ standards: t.Optional(t.Array(StandardSchema)) }),
  listStandardsResponse401: t.Unknown(),
  listStandardsResponse403: t.Unknown(),
  listStandardsResponse429: t.Unknown(),
  updateStandardParams: t.Object({ id: t.String() }),
  updateStandardHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateStandardBody: t.Object({
    active: t.Optional(t.Boolean()),
    values: t.Optional(t.Object({ regex: t.Optional(t.String()) })),
    description: t.Optional(t.String()),
    inclusions: t.Optional(t.Array(StandardInclusionExclusionSchema)),
    exclusions: t.Optional(t.Array(StandardInclusionExclusionSchema)),
  }),
  updateStandardResponse400: t.Unknown(),
  updateStandardResponse401: t.Unknown(),
  updateStandardResponse403: t.Unknown(),
  updateStandardResponse429: t.Unknown(),
  listResourceStandardsManyServicesParams: t.Object({
    resource_type: t.Literal('technical_services'),
  }),
  listResourceStandardsManyServicesQuery: t.Object({ ids: t.Array(t.String()) }),
  listResourceStandardsManyServicesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  listResourceStandardsManyServicesResponse200: t.Object({
    resources: t.Optional(t.Array(StandardAppliedSchema)),
  }),
  listResourceStandardsManyServicesResponse401: t.Unknown(),
  listResourceStandardsManyServicesResponse403: t.Unknown(),
  listResourceStandardsManyServicesResponse429: t.Unknown(),
  listResourceStandardsParams: t.Object({
    id: t.String(),
    resource_type: t.Literal('technical_services'),
  }),
  listResourceStandardsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  listResourceStandardsResponse401: t.Unknown(),
  listResourceStandardsResponse403: t.Unknown(),
  listResourceStandardsResponse429: t.Unknown(),
} as const

export type StandardsModel = {
  [k in keyof typeof StandardsModel]: UnwrapSchema<(typeof StandardsModel)[k]>
}
