import { t, type UnwrapSchema } from 'elysia'

export const DeletevcenterclientModel = {
  DeleteVcenterClientHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteVcenterClientBody: t.Object({
    vcenterClientID: t.String({
      pattern: '^vcc-[0-9a-zA-Z]{17}$',
      minLength: 21,
      maxLength: 21,
      description: 'ID of resource to be deleted.',
    }),
  }),
} as const

export type DeletevcenterclientModel = {
  [k in keyof typeof DeletevcenterclientModel]: UnwrapSchema<(typeof DeletevcenterclientModel)[k]>
}
