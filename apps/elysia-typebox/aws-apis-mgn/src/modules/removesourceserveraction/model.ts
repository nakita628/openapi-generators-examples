import { t, type UnwrapSchema } from 'elysia'

export const RemovesourceserveractionModel = {
  RemoveSourceServerActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RemoveSourceServerActionBody: t.Object({
    actionID: t.String({
      pattern: '[0-9a-zA-Z]$',
      minLength: 1,
      maxLength: 64,
      description: 'Source server post migration custom action ID to remove.',
    }),
    sourceServerID: t.String({
      pattern: '^s-[0-9a-zA-Z]{17}$',
      minLength: 19,
      maxLength: 19,
      description: 'Source server ID of the post migration custom action to remove.',
    }),
  }),
} as const

export type RemovesourceserveractionModel = {
  [k in keyof typeof RemovesourceserveractionModel]: UnwrapSchema<
    (typeof RemovesourceserveractionModel)[k]
  >
}
