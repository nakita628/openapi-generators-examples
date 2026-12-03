import { Elysia, t } from 'elysia'
import { TagsModel } from './model'

export const tags = new Elysia()
  .get('/tags/:word', ({ params }) => { throw new Error('Not implemented') }, {
    params: TagsModel.get_tagParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tags\\Essentials'],
      summary: 'Get a specific tag',
      description: 'This method gets a specific tag from all available tags.',
      operationId: 'get_tag',
    },
  })
  .get('/tags/:word/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagsModel.get_videos_with_tagParams,
    query: TagsModel.get_videos_with_tagQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos\\Tags'],
      summary: 'Get all the videos with a specific tag',
      description: 'This method returns all the videos associated with the specified tag.',
      operationId: 'get_videos_with_tag',
    },
  })
