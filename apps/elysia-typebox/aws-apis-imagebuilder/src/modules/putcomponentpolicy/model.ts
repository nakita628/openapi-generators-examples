import { t, type UnwrapSchema } from 'elysia'

export const PutcomponentpolicyModel = {
  PutComponentPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutComponentPolicyBody: t.Object({
    componentArn: t.String({
      pattern:
        '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+/[0-9]+$',
      description:
        'The Amazon Resource Name (ARN) of the component that this policy should be applied to.',
    }),
    policy: t.String({ minLength: 1, maxLength: 30000, description: 'The policy to apply.' }),
  }),
} as const

export type PutcomponentpolicyModel = {
  [k in keyof typeof PutcomponentpolicyModel]: UnwrapSchema<(typeof PutcomponentpolicyModel)[k]>
}
