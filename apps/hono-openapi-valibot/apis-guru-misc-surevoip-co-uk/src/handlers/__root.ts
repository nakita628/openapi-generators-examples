import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ status: v.literal('OK') }))),
          },
          'text/xml': {
            schema: { $ref: '#/paths/~1/get/responses/200/content/application~1json/schema' },
          },
        },
        description: 'Return Status OK and/or resource list',
      },
    },
    summary: 'List global resources',
    tags: ['global'],
  }),
  validator(
    'query',
    v.object({
      hypermedia: v.optional(v.picklist(['yes', 'no']), 'yes'),
      'content-type': v.optional(
        v.picklist(['application/json', 'text/html', 'text/xml', 'application/xml']),
        'application/json',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
