import { t, type UnwrapSchema } from 'elysia'

export const ProjectProjectidModel = {
  DescribeProjectQuery: t.Object({
    projectId: t.String({ description: ' Unique project identifier. ' }),
    syncFromResources: t.Optional(t.Boolean()),
  }),
  DescribeProjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ProjectProjectidModel = {
  [k in keyof typeof ProjectProjectidModel]: UnwrapSchema<(typeof ProjectProjectidModel)[k]>
}
