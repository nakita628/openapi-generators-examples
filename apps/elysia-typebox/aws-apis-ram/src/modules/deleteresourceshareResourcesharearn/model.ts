import { t, type UnwrapSchema } from 'elysia'

export const DeleteresourceshareResourcesharearnModel = {
  DeleteResourceShareQuery: t.Object({
    resourceShareArn: t.String(),
    clientToken: t.Optional(t.String()),
  }),
  DeleteResourceShareHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DeleteresourceshareResourcesharearnModel = {
  [k in keyof typeof DeleteresourceshareResourcesharearnModel]: UnwrapSchema<
    (typeof DeleteresourceshareResourcesharearnModel)[k]
  >
}
