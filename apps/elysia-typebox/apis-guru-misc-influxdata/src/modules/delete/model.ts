import { t, type UnwrapSchema } from 'elysia'

export const DeleteModel = {
  PostDeleteQuery: t.Object({
    org: t.Optional(t.String({ description: 'Only points from this organization are deleted.' })),
    bucket: t.Optional(t.String({ description: 'Only points from this bucket are deleted.' })),
    orgID: t.Optional(t.String()),
    bucketID: t.Optional(t.String({ description: 'Only points from this bucket ID are deleted.' })),
  }),
  PostDeleteHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type DeleteModel = { [k in keyof typeof DeleteModel]: UnwrapSchema<(typeof DeleteModel)[k]> }
