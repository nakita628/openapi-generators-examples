import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetPhotonadminproxyserviceDescribeimagepermissionsModel = {
  DescribeImagePermissionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeImagePermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('PhotonAdminProxyService.DescribeImagePermissions'),
  }),
} as const

export type XAmzTargetPhotonadminproxyserviceDescribeimagepermissionsModel = {
  [k in keyof typeof XAmzTargetPhotonadminproxyserviceDescribeimagepermissionsModel]: UnwrapSchema<
    (typeof XAmzTargetPhotonadminproxyserviceDescribeimagepermissionsModel)[k]
  >
}
