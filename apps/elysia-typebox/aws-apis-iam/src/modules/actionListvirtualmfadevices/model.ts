import { t, type UnwrapSchema } from 'elysia'

export const ActionListvirtualmfadevicesModel = {
  GET_ListVirtualMFADevicesQuery: t.Object({
    AssignmentStatus: t.Optional(
      t.UnionEnum(['Assigned', 'Unassigned', 'Any'], { default: undefined }),
    ),
    Marker: t.Optional(t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 320 })),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    Action: t.Literal('ListVirtualMFADevices'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_ListVirtualMFADevicesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListVirtualMFADevicesQuery: t.Object({
    MaxItems: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('ListVirtualMFADevices'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_ListVirtualMFADevicesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListvirtualmfadevicesModel = {
  [k in keyof typeof ActionListvirtualmfadevicesModel]: UnwrapSchema<
    (typeof ActionListvirtualmfadevicesModel)[k]
  >
}
