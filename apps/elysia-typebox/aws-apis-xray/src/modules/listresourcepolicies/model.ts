import { t, type UnwrapSchema } from 'elysia'

export const ListresourcepoliciesModel = {
  ListResourcePoliciesQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  ListResourcePoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListResourcePoliciesBody: t.Object({
    NextToken: t.Optional(
      t.String({ minLength: 1, maxLength: 100, description: 'Not currently supported.' }),
    ),
  }),
} as const

export type ListresourcepoliciesModel = {
  [k in keyof typeof ListresourcepoliciesModel]: UnwrapSchema<(typeof ListresourcepoliciesModel)[k]>
}
