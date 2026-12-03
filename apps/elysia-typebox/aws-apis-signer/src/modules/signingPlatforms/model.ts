import { t, type UnwrapSchema } from 'elysia'

export const SigningPlatformsModel = {
  GetSigningPlatformParams: t.Object({ platformId: t.String() }),
  GetSigningPlatformHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListSigningPlatformsQuery: t.Object({
    category: t.Optional(t.String()),
    partner: t.Optional(t.String()),
    target: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 25 })),
    nextToken: t.Optional(t.String()),
  }),
  ListSigningPlatformsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type SigningPlatformsModel = {
  [k in keyof typeof SigningPlatformsModel]: UnwrapSchema<(typeof SigningPlatformsModel)[k]>
}
