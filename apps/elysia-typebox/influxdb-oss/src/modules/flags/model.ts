import { t, type UnwrapSchema } from 'elysia'

export const FlagsModel = {
  GetFlagsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetFlagsResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
} as const

export type FlagsModel = { [k in keyof typeof FlagsModel]: UnwrapSchema<(typeof FlagsModel)[k]> }
