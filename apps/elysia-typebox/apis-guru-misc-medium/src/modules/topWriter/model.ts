import { t, type UnwrapSchema } from 'elysia'

export const TopWriterModel = {
  getTop_writerByTopic_slugParams: t.Object({ topic_slug: t.String({ example: 'relationships' }) }),
  getTop_writerByTopic_slugQuery: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
  }),
  getTop_writerByTopic_slugResponse200: t.Object({
    top_writers: t.Optional(t.Array(t.String({ example: '1985b61817c3' }))),
  }),
} as const

export type TopWriterModel = {
  [k in keyof typeof TopWriterModel]: UnwrapSchema<(typeof TopWriterModel)[k]>
}
