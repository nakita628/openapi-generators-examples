import { t, type UnwrapSchema } from 'elysia'

export const DisconnectfromserviceModel = {
  DisconnectFromServiceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisconnectFromServiceBody: t.Object({
    sourceServerID: t.String({
      pattern: '^s-[0-9a-zA-Z]{17}$',
      minLength: 19,
      maxLength: 19,
      description: 'Request to disconnect Source Server from service by Server ID.',
    }),
  }),
} as const

export type DisconnectfromserviceModel = {
  [k in keyof typeof DisconnectfromserviceModel]: UnwrapSchema<
    (typeof DisconnectfromserviceModel)[k]
  >
}
