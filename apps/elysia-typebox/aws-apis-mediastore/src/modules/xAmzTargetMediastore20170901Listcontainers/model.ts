import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetMediastore20170901ListcontainersModel = {
  ListContainersQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListContainersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('MediaStore_20170901.ListContainers'),
  }),
} as const

export type XAmzTargetMediastore20170901ListcontainersModel = {
  [k in keyof typeof XAmzTargetMediastore20170901ListcontainersModel]: UnwrapSchema<
    (typeof XAmzTargetMediastore20170901ListcontainersModel)[k]
  >
}
