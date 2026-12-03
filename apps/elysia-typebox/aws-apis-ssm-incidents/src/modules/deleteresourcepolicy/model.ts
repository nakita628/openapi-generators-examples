import { t, type UnwrapSchema } from 'elysia'

export const DeleteresourcepolicyModel = {
  DeleteResourcePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteResourcePolicyBody: t.Object({
    policyId: t.String({
      minLength: 0,
      maxLength: 256,
      description: "The ID of the resource policy you're deleting.",
    }),
    resourceArn: t.String({
      pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
      minLength: 0,
      maxLength: 1000,
      description:
        "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
    }),
  }),
} as const

export type DeleteresourcepolicyModel = {
  [k in keyof typeof DeleteresourcepolicyModel]: UnwrapSchema<(typeof DeleteresourcepolicyModel)[k]>
}
