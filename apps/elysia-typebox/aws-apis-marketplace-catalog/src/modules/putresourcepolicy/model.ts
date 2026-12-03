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
    ResourceArn: t.String({
      pattern:
        '^arn:[\\w+=/,.@-]+:aws-marketplace:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(/[\\w+=,.@-]+)*$',
      minLength: 1,
      maxLength: 255,
      description:
        'The Amazon Resource Name (ARN) of the Entity resource you want to associate with a resource policy. ',
    }),
    Policy: t.String({
      pattern: '^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$',
      minLength: 1,
      maxLength: 10240,
      description: 'The policy document to set; formatted in JSON.',
    }),
  }),
} as const

export type PutresourcepolicyModel = {
  [k in keyof typeof PutresourcepolicyModel]: UnwrapSchema<(typeof PutresourcepolicyModel)[k]>
}
