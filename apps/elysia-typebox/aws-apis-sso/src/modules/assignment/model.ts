import { t, type UnwrapSchema } from 'elysia'

export const AssignmentModel = {
  ListAccountRolesQuery: t.Object({
    next_token: t.Optional(t.String()),
    max_result: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    account_id: t.String(),
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListAccountRolesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-sso_bearer_token': t.String(),
  }),
  ListAccountsQuery: t.Object({
    next_token: t.Optional(t.String()),
    max_result: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListAccountsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-sso_bearer_token': t.String(),
  }),
} as const

export type AssignmentModel = {
  [k in keyof typeof AssignmentModel]: UnwrapSchema<(typeof AssignmentModel)[k]>
}
