import { t, type UnwrapSchema } from 'elysia'

export const ResourcePolicyModel = {
  GetResourcePolicyParams: t.Object({
    resourceArn: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
  }),
  GetResourcePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutResourcePolicyParams: t.Object({
    resourceArn: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
  }),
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
    PolicyDocument: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 10000000,
      description: 'The JSON resource policy document.',
    }),
  }),
  DeleteResourcePolicyParams: t.Object({
    resourceArn: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
  }),
  DeleteResourcePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ResourcePolicyModel = {
  [k in keyof typeof ResourcePolicyModel]: UnwrapSchema<(typeof ResourcePolicyModel)[k]>
}
