import { Elysia } from 'elysia'
import { TopWriterModel } from './model'

export const topWriter = new Elysia().get('/top_writer/:topic_slug', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: TopWriterModel.getTop_writerByTopic_slugParams,
  query: TopWriterModel.getTop_writerByTopic_slugQuery,
  response: { 200: TopWriterModel.getTop_writerByTopic_slugResponse200 },
  detail: {
    tags: ['Misc'],
    summary: 'Get Top Writers',
    description:
      'Returns a list of top writers (`user_ids`) within a particular topic/niche (`topic_slug`). \ne.g. \n- blockchain\n- relationships\n- artificial-intelligence, etc ...\n\n**Note:** You can use optional `count` query parameter to limit the number of results.  The maximum number of top writers within a topic/niche will be 250.\n',
    operationId: 'getTop_writerByTopic_slug',
  },
})
