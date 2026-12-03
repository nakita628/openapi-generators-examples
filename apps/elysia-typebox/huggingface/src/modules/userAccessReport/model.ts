import { t, type UnwrapSchema } from 'elysia'

export const UserAccessReportModel = {
  getByNamespaceByRepoUserAccessReportParams: t.Object({ namespace: t.String(), repo: t.String() }),
  getByNamespaceByRepoUserAccessReportResponse200: t.String(),
} as const

export type UserAccessReportModel = {
  [k in keyof typeof UserAccessReportModel]: UnwrapSchema<(typeof UserAccessReportModel)[k]>
}
