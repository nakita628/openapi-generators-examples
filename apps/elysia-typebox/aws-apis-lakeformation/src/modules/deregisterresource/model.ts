import { t, type UnwrapSchema } from 'elysia'

export const DeregisterresourceModel = {
  DeregisterResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeregisterResourceBody: t.Object({
    ResourceArn: t.String({
      description: 'The Amazon Resource Name (ARN) of the resource that you want to deregister.',
    }),
  }),
} as const

export type DeregisterresourceModel = {
  [k in keyof typeof DeregisterresourceModel]: UnwrapSchema<(typeof DeregisterresourceModel)[k]>
}
