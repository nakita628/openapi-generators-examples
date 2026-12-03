import { t, type UnwrapSchema } from 'elysia'

export const OrganizationDomainsModel = {
  ListAllOrganizationDomainsQuery: t.Object({
    organization_id: t.Optional(t.String()),
    verified: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    enrollment_mode: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'manual_invitation',
            'automatic_invitation',
            'automatic_suggestion',
            'enterprise_sso',
            '-manual_invitation',
            '-automatic_invitation',
            '-automatic_suggestion',
            '-enterprise_sso',
          ],
          { default: undefined },
        ),
      ),
    ),
    query: t.Optional(t.String()),
    domains: t.Optional(t.Array(t.String())),
    order_by: t.Optional(t.String({ default: '-created_at' })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
  }),
} as const

export type OrganizationDomainsModel = {
  [k in keyof typeof OrganizationDomainsModel]: UnwrapSchema<(typeof OrganizationDomainsModel)[k]>
}
