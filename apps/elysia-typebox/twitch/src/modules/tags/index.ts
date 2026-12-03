import { Elysia, t } from 'elysia'
import { GetAllStreamTagsResponseSchema, StreamTagSchema } from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({ GetAllStreamTagsResponse: GetAllStreamTagsResponseSchema, StreamTag: StreamTagSchema })
  .get('/tags/streams', ({ query }) => { throw new Error('Not implemented') }, {
    query: TagsModel.getAllStreamTagsQuery,
    response: { 200: 'GetAllStreamTagsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Tags'],
      summary:
        'Gets the list of all stream tags that Twitch defines. You can also filter the list by one or more tag IDs.',
      description:
        '**IMPORTANT** Twitch is moving from Twitch-defined tags to channel-defined tags. **IMPORTANT** As of February 28, 2023, this endpoint returns an empty array. On July 13, 2023, it will return a 410 response.\n\nGets a list of all stream tags that Twitch defines. The broadcaster may apply any of these to their channel except automatic tags. For an online list of the possible tags, see [List of All Tags](https://www.twitch.tv/directory/all/tags).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-all-stream-tags',
      security: [{ twitch_auth: [] }],
    },
  })
