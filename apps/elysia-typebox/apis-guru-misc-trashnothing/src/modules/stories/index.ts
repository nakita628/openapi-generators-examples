import { Elysia, t } from 'elysia'
import { PhotoSchema, StorySchema, UserSchema } from '../../components/schemas'
import { StoriesModel } from './model'

export const stories = new Elysia()
  .model({ Photo: PhotoSchema, Story: StorySchema, User: UserSchema })
  .get('/stories', ({ query }) => { throw new Error('Not implemented') }, {
    query: StoriesModel.get_storiesQuery,
    response: { 200: StoriesModel.get_storiesResponse200, 400: t.Void() },
    detail: {
      tags: ['stories'],
      summary: 'List stories',
      operationId: 'get_stories',
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
    },
  })
  .post('/stories', ({ body }) => { throw new Error('Not implemented') }, {
    body: StoriesModel.submit_storyBody,
    response: { 200: 'Story', 400: t.Void() },
    detail: { tags: ['stories'], summary: 'Submit a story', operationId: 'submit_story' },
  })
  .get('/stories/:story_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StoriesModel.get_storyParams,
    query: StoriesModel.get_storyQuery,
    response: { 200: 'Story', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['stories'],
      summary: 'Retrieve a story',
      operationId: 'get_story',
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
    },
  })
  .put('/stories/:story_id/like', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StoriesModel.like_storyParams,
    query: StoriesModel.like_storyQuery,
    response: { 200: 'Story', 404: t.Void() },
    detail: { tags: ['stories'], summary: 'Like a story', operationId: 'like_story' },
  })
  .put('/stories/:story_id/unlike', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StoriesModel.unlike_storyParams,
    query: StoriesModel.unlike_storyQuery,
    response: { 200: 'Story', 404: t.Void() },
    detail: { tags: ['stories'], summary: 'Unlike a story', operationId: 'unlike_story' },
  })
  .post('/stories/:story_id/viewed', ({ params }) => { throw new Error('Not implemented') }, {
    params: StoriesModel.viewed_storyParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['stories'],
      summary: 'Record story viewed',
      description:
        'Records every time a user views the full story (and not just a preview or snippet),',
      operationId: 'viewed_story',
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
    },
  })
