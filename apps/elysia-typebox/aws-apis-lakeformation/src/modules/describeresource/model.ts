import { t, type UnwrapSchema } from 'elysia'

export const DescriberesourceModel = {
  DescribeResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeResourceBody: t.Object({ ResourceArn: t.String({ description: 'The resource ARN.' }) }),
} as const

export type DescriberesourceModel = {
  [k in keyof typeof DescriberesourceModel]: UnwrapSchema<(typeof DescriberesourceModel)[k]>
}
