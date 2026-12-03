import { Elysia } from 'elysia'
import { LatestpostsModel } from './model'

export const latestposts = new Elysia().get('/latestposts/:topic_slug', ({ params }) => { throw new Error('Not implemented') }, {
  params: LatestpostsModel.getLatestpostsByTopic_slugParams,
  response: { 200: LatestpostsModel.getLatestpostsByTopic_slugResponse200 },
  detail: {
    tags: ['Misc'],
    summary: 'Get Latest Posts',
    description:
      'Returns a list of latest posts (`article_ids`) for a topic/niche (as classified by the Medium platform). Example of a topic/niche can be:\n* blockchain\n* relationships\n* mental-health, etc …\n\nThese are known as `topic_slugs`. At any given moment, this endpoint will return a list of 25 articles (`article_ids`).\n',
    operationId: 'getLatestpostsByTopic_slug',
  },
})
