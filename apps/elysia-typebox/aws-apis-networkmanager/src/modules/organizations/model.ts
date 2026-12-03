import { t, type UnwrapSchema } from 'elysia'

export const OrganizationsModel = {
  ListOrganizationServiceAccessStatusQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
  }),
  ListOrganizationServiceAccessStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartOrganizationServiceAccessUpdateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartOrganizationServiceAccessUpdateBody: t.Object({
    Action: t.String({
      minLength: 0,
      maxLength: 50,
      description:
        'The action to take for the update request. This can be either <code>ENABLE</code> or <code>DISABLE</code>.',
    }),
  }),
} as const

export type OrganizationsModel = {
  [k in keyof typeof OrganizationsModel]: UnwrapSchema<(typeof OrganizationsModel)[k]>
}
