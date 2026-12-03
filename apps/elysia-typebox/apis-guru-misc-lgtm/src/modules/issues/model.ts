import { t, type UnwrapSchema } from 'elysia'

export const IssuesModel = {
  getIssueParams: t.Object({
    'project-id': t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    'alert-key': t.String(),
  }),
} as const

export type IssuesModel = { [k in keyof typeof IssuesModel]: UnwrapSchema<(typeof IssuesModel)[k]> }
