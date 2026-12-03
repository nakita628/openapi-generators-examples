import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const noticeHtmlGzHandler = new Hono().get(
  '/NOTICE.html.gz',
  describeRoute({
    deprecated: false,
    description: 'All licenses of programs used by Home.',
    operationId: 'LegalNotice',
    responses: {
      '200': {
        content: {
          'text/plain': {
            example: '<html><!-- a long page --></html>',
            schema: resolver(type('string')),
          },
        },
        description: '',
        headers: {},
      },
    },
    summary: 'Legal Notice',
    tags: ['Static Files'],
  }),
  (c) => { throw new Error('Not implemented') },
)
