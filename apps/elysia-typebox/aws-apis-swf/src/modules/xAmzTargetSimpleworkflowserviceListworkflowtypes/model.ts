import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSimpleworkflowserviceListworkflowtypesModel = {
  ListWorkflowTypesQuery: t.Object({
    maximumPageSize: t.Optional(t.String()),
    nextPageToken: t.Optional(t.String()),
  }),
  ListWorkflowTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SimpleWorkflowService.ListWorkflowTypes'),
  }),
} as const

export type XAmzTargetSimpleworkflowserviceListworkflowtypesModel = {
  [k in keyof typeof XAmzTargetSimpleworkflowserviceListworkflowtypesModel]: UnwrapSchema<
    (typeof XAmzTargetSimpleworkflowserviceListworkflowtypesModel)[k]
  >
}
