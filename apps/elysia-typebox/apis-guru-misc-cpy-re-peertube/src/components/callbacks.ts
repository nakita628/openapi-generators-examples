import { VideoListResponseSchema } from './schemas'

export const SearchIndexCallback = {
  'https://search.example.org/api/v1/search/videos': {
    post: {
      responses: {
        '200': {
          content: { 'application/json': { schema: VideoListResponseSchema } },
          description: 'successful operation',
        },
      },
      summary:
        'third-party search index MAY be used instead of the local index, if enabled by the instance admin. see `searchTarget`',
    },
  },
} as const
