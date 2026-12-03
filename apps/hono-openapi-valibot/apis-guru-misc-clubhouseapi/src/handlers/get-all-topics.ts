import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const getAllTopicsHandler = new Hono().get(
  '/get_all_topics',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              latest: {
                value: {
                  topics: [
                    {
                      abbreviated_title: 'Example',
                      id: 1,
                      title: 'Example',
                      topics: [
                        { abbreviated_title: 'The Future', id: 140, title: '⏳ The Future' },
                      ],
                    },
                  ],
                },
              },
            },
          },
        },
        description: 'a list of topics',
      },
    },
    summary: 'gets all topics.',
  }),
  (c) => { throw new Error('Not implemented') },
)
