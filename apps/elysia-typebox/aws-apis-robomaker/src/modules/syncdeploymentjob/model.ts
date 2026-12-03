import { t, type UnwrapSchema } from 'elysia'

export const SyncdeploymentjobModel = {
  SyncDeploymentJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SyncDeploymentJobBody: t.Object({
    clientRequestToken: t.String({
      pattern: '[a-zA-Z0-9_\\-=]*',
      minLength: 1,
      maxLength: 64,
      description:
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    }),
    fleet: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The target fleet for the synchronization.',
    }),
  }),
} as const

export type SyncdeploymentjobModel = {
  [k in keyof typeof SyncdeploymentjobModel]: UnwrapSchema<(typeof SyncdeploymentjobModel)[k]>
}
