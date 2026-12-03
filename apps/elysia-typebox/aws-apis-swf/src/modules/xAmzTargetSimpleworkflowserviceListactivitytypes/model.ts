import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSimpleworkflowserviceListactivitytypesModel = {
  ListActivityTypesQuery: t.Object({
    maximumPageSize: t.Optional(t.String()),
    nextPageToken: t.Optional(t.String()),
  }),
  ListActivityTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SimpleWorkflowService.ListActivityTypes'),
  }),
} as const

export type XAmzTargetSimpleworkflowserviceListactivitytypesModel = {
  [k in keyof typeof XAmzTargetSimpleworkflowserviceListactivitytypesModel]: UnwrapSchema<
    (typeof XAmzTargetSimpleworkflowserviceListactivitytypesModel)[k]
  >
}
