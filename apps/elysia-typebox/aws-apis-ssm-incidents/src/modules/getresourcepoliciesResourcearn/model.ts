import { t, type UnwrapSchema } from 'elysia'

export const GetresourcepoliciesResourcearnModel = {
  GetResourcePoliciesQuery: t.Object({
    resourceArn: t.String({
      pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
      minLength: 0,
      maxLength: 1000,
    }),
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetResourcePoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetResourcePoliciesBody: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of resource policies to display for each page of results.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2000,
        description: 'The pagination token to continue to the next page of results.',
      }),
    ),
  }),
} as const

export type GetresourcepoliciesResourcearnModel = {
  [k in keyof typeof GetresourcepoliciesResourcearnModel]: UnwrapSchema<
    (typeof GetresourcepoliciesResourcearnModel)[k]
  >
}
