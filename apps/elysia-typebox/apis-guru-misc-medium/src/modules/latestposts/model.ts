import { t, type UnwrapSchema } from 'elysia'

export const LatestpostsModel = {
  getLatestpostsByTopic_slugParams: t.Object({
    topic_slug: t.String({ example: 'artificial-intelligence' }),
  }),
  getLatestpostsByTopic_slugResponse200: t.Object({
    latestposts: t.Optional(t.Array(t.String({ example: '67fa62fc1971' }))),
  }),
} as const

export type LatestpostsModel = {
  [k in keyof typeof LatestpostsModel]: UnwrapSchema<(typeof LatestpostsModel)[k]>
}
