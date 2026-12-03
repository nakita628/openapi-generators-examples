import { t, type UnwrapSchema } from 'elysia'
import {
  SourcesSourceSchema,
  SourcesWorkflowSchema,
  WorkflowsWorkflowSchema,
} from '../../components/schemas'

export const GitopsModel = {
  GitOpsSourcesListQuery: t.Object({
    search: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    order: t.Optional(t.String()),
    start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    status: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['git', 'helm', 'oci'], { default: undefined })),
  }),
  GitOpsSourcesListResponse200: t.Array(SourcesSourceSchema),
  GitOpsSourceGetParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  GitOpsSourcesUpdateGitParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  GitOpsSourcesDeleteParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  GitOpsSourcesUpdateAccessParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  GitOpsSourcesTestByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  GitOpsSourceWorkflowsListParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  GitOpsSourceWorkflowsListResponse200: t.Array(SourcesWorkflowSchema),
  GitOpsWorkflowsListQuery: t.Object({
    search: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['name', 'status', 'creationDate', 'lastSyncDate'], { default: undefined }),
    ),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    endpointIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    status: t.Optional(
      t.UnionEnum(['healthy', 'syncing', 'error', 'paused', 'unknown'], { default: undefined }),
    ),
    type: t.Optional(t.Literal('stack')),
    platform: t.Optional(
      t.UnionEnum(['dockerStandalone', 'dockerSwarm', 'kubernetes'], { default: undefined }),
    ),
  }),
  GitOpsWorkflowsListResponse200: t.Array(WorkflowsWorkflowSchema),
  GitOpsWorkflowGetParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type GitopsModel = { [k in keyof typeof GitopsModel]: UnwrapSchema<(typeof GitopsModel)[k]> }
