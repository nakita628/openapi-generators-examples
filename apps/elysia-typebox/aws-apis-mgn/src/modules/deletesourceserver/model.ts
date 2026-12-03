import { t, type UnwrapSchema } from 'elysia'

export const DeletesourceserverModel = {
  DeleteSourceServerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteSourceServerBody: t.Object({
    sourceServerID: t.String({
      pattern: '^s-[0-9a-zA-Z]{17}$',
      minLength: 19,
      maxLength: 19,
      description: 'Request to delete Source Server from service by Server ID.',
    }),
  }),
} as const

export type DeletesourceserverModel = {
  [k in keyof typeof DeletesourceserverModel]: UnwrapSchema<(typeof DeletesourceserverModel)[k]>
}
