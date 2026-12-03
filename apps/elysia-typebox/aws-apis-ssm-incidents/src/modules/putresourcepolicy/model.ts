import { t, type UnwrapSchema } from 'elysia'

export const PutresourcepolicyModel = {
  PutResourcePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutResourcePolicyBody: t.Object({
    policy: t.String({
      minLength: 0,
      maxLength: 4000,
      description: 'Details of the resource policy.',
    }),
    resourceArn: t.String({
      pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
      minLength: 0,
      maxLength: 1000,
      description:
        'The Amazon Resource Name (ARN) of the response plan to add the resource policy to.',
    }),
  }),
} as const

export type PutresourcepolicyModel = {
  [k in keyof typeof PutresourcepolicyModel]: UnwrapSchema<(typeof PutresourcepolicyModel)[k]>
}
