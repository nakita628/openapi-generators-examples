import { t, type UnwrapSchema } from 'elysia'

export const DeleteModel = {
  PostDeleteQuery: t.Object({
    org: t.Optional(t.String({ description: 'The organization name or ID.' })),
    bucket: t.Optional(t.String({ description: 'The bucket name or ID.' })),
    orgID: t.Optional(t.String({ description: 'The organization ID.' })),
    bucketID: t.Optional(t.String({ description: 'The bucket ID.' })),
  }),
  PostDeleteHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostDeleteResponse401: t.Object({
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

export type DeleteModel = { [k in keyof typeof DeleteModel]: UnwrapSchema<(typeof DeleteModel)[k]> }
