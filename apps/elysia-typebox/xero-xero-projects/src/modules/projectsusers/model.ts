import { t, type UnwrapSchema } from 'elysia'

export const ProjectsusersModel = {
  getProjectUsersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 500, example: 100, default: 50 })),
  }),
  getProjectUsersHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type ProjectsusersModel = {
  [k in keyof typeof ProjectsusersModel]: UnwrapSchema<(typeof ProjectsusersModel)[k]>
}
