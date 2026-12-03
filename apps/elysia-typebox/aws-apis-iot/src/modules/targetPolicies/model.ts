import { t, type UnwrapSchema } from 'elysia'

export const TargetPoliciesModel = {
  AttachPolicyParams: t.Object({
    policyName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
  }),
  AttachPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AttachPolicyBody: t.Object({
    target: t.String({
      description:
        'The <a href="https://docs.aws.amazon.com/iot/latest/developerguide/security-iam.html">identity</a> to which the policy is attached. For example, a thing group or a certificate.',
    }),
  }),
  DetachPolicyParams: t.Object({
    policyName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
  }),
  DetachPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DetachPolicyBody: t.Object({
    target: t.String({ description: 'The target from which the policy will be detached.' }),
  }),
} as const

export type TargetPoliciesModel = {
  [k in keyof typeof TargetPoliciesModel]: UnwrapSchema<(typeof TargetPoliciesModel)[k]>
}
