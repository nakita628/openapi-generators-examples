import { t, type UnwrapSchema } from 'elysia'

export const V1betaModel = {
  workflowexecutionsProjectsLocationsWorkflowsExecutionsGetParams: t.Object({ parent: t.String() }),
  workflowexecutionsProjectsLocationsWorkflowsExecutionsGetQuery: t.Object({
    '$.xgafv': t.Optional(t.UnionEnum(['1', '2'], { default: undefined })),
    access_token: t.Optional(t.String()),
    alt: t.Optional(t.UnionEnum(['json', 'media', 'proto'], { default: undefined })),
    callback: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    upload_protocol: t.Optional(t.String()),
    uploadType: t.Optional(t.String()),
    view: t.Optional(
      t.UnionEnum(['EXECUTION_VIEW_UNSPECIFIED', 'BASIC', 'FULL'], { default: undefined }),
    ),
  }),
  workflowexecutionsProjectsLocationsWorkflowsExecutionsListParams: t.Object({
    parent: t.String(),
  }),
  workflowexecutionsProjectsLocationsWorkflowsExecutionsListQuery: t.Object({
    '$.xgafv': t.Optional(t.UnionEnum(['1', '2'], { default: undefined })),
    access_token: t.Optional(t.String()),
    alt: t.Optional(t.UnionEnum(['json', 'media', 'proto'], { default: undefined })),
    callback: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    upload_protocol: t.Optional(t.String()),
    uploadType: t.Optional(t.String()),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageToken: t.Optional(t.String()),
    view: t.Optional(
      t.UnionEnum(['EXECUTION_VIEW_UNSPECIFIED', 'BASIC', 'FULL'], { default: undefined }),
    ),
  }),
  workflowexecutionsProjectsLocationsWorkflowsExecutionsCreateParams: t.Object({
    parent: t.String(),
  }),
  workflowexecutionsProjectsLocationsWorkflowsExecutionsCreateQuery: t.Object({
    '$.xgafv': t.Optional(t.UnionEnum(['1', '2'], { default: undefined })),
    access_token: t.Optional(t.String()),
    alt: t.Optional(t.UnionEnum(['json', 'media', 'proto'], { default: undefined })),
    callback: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    upload_protocol: t.Optional(t.String()),
    uploadType: t.Optional(t.String()),
  }),
} as const

export type V1betaModel = { [k in keyof typeof V1betaModel]: UnwrapSchema<(typeof V1betaModel)[k]> }
