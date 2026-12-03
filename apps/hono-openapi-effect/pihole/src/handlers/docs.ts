import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const docsHandler = new Hono().get(
  '/docs',
  describeRoute({
    summary: 'Get the embedded API documentation rendered as HTML',
    tags: ['Documentation'],
    operationId: 'get_docs',
    security: [],
    description:
      'This API hook returns the embedded API documentation rendered as HTML. Note that this endpoint is supposed to be accessed from web browsers only. The automatically generated `curl` example will *not* create a *full* (as in: self-contained) clone of the documentation.\n',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'text/html': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.String.annotate({
                  description: 'HTML document',
                  jsonSchemaExamples: [
                    '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <title>API Documentation</title>\n</body>\n</html>\n',
                  ],
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
