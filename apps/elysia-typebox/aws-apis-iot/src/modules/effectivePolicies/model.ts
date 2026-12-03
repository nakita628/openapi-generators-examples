import { t, type UnwrapSchema } from 'elysia'

export const EffectivePoliciesModel = {
  GetEffectivePoliciesQuery: t.Object({
    thingName: t.Optional(t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 })),
  }),
  GetEffectivePoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetEffectivePoliciesBody: t.Object({
    principal: t.Optional(
      t.String({
        description:
          'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
      }),
    ),
    cognitoIdentityPoolId: t.Optional(t.String({ description: 'The Cognito identity pool ID.' })),
  }),
} as const

export type EffectivePoliciesModel = {
  [k in keyof typeof EffectivePoliciesModel]: UnwrapSchema<(typeof EffectivePoliciesModel)[k]>
}
