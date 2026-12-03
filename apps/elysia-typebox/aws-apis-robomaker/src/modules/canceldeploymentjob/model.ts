import { t, type UnwrapSchema } from 'elysia'

export const CanceldeploymentjobModel = {
  CancelDeploymentJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CancelDeploymentJobBody: t.Object({
    job: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The deployment job ARN to cancel.',
    }),
  }),
} as const

export type CanceldeploymentjobModel = {
  [k in keyof typeof CanceldeploymentjobModel]: UnwrapSchema<(typeof CanceldeploymentjobModel)[k]>
}
