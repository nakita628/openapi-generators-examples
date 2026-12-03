import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const parentsHandler = new Hono().get(
  '/parents/:sha1/:count/:cursor',
  describeRoute({
    description:
      'Return parents from a given SHA1. A number of element to return and an offset must be given. If not set it will be the 100 first elements. A cursor must be given to paginate over. The starting cursor is 0.',
    operationId: 'get_parents',
    responses: {
      '200': { description: 'Success' },
      '400': { description: 'SHA1 value incorrect, expecting a SHA1 value in hex format' },
      '404': { description: 'The SHA1 value has no known parent.' },
    },
    tags: ['default'],
  }),
  validator(
    'param',
    v.object({
      sha1: v.string(),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cursor: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
