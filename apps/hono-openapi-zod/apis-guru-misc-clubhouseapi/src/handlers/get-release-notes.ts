import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const getReleaseNotesHandler = new Hono().post(
  '/get_release_notes',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              latest: {
                value: {
                  action: "See What's New",
                  should_display: true,
                  title: '🕹 You are now using the latest update of Clubhouse!',
                  url: 'https://whatsnew.joinclubhouse.com',
                },
              },
            },
          },
        },
        description: 'the response',
      },
    },
    summary: 'gets release notes.',
  }),
  (c) => { throw new Error('Not implemented') },
)
