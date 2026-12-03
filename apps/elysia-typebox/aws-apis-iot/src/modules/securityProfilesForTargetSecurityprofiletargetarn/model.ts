import { t, type UnwrapSchema } from 'elysia'

export const SecurityProfilesForTargetSecurityprofiletargetarnModel = {
  ListSecurityProfilesForTargetQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    recursive: t.Optional(t.Boolean()),
    securityProfileTargetArn: t.String(),
  }),
  ListSecurityProfilesForTargetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type SecurityProfilesForTargetSecurityprofiletargetarnModel = {
  [k in keyof typeof SecurityProfilesForTargetSecurityprofiletargetarnModel]: UnwrapSchema<
    (typeof SecurityProfilesForTargetSecurityprofiletargetarnModel)[k]
  >
}
