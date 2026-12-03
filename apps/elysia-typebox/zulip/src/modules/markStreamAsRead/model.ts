import { t, type UnwrapSchema } from 'elysia'

export const MarkStreamAsReadModel = {
  markStreamAsReadBody: t.Object({
    stream_id: t.Integer({
      maximum: 9007199254740991,
      example: 43,
      description: 'The ID of the channel to access.\n',
    }),
  }),
} as const

export type MarkStreamAsReadModel = {
  [k in keyof typeof MarkStreamAsReadModel]: UnwrapSchema<(typeof MarkStreamAsReadModel)[k]>
}
