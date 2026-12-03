import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
            schema: resolver(
              v.pipe(v.string(), v.metadata({ examples: ['<html><!-- a long page --></html>'] })),
            ),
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
