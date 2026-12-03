import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { _400Response, _403Response, _418Response, _429Response, _500Response } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    tags: ['Health'],
    summary: 'Root endpoint',
    description: 'Root endpoint has no other function than to point end users to documentation.\n',
    responses: {
      '200': {
        description: 'Information pointing to the documentation.',
        content: {
          'application/json': {
            schema: resolver(
              v.object({
                url: v.pipe(v.string(), v.metadata({ examples: ['https://blockfrost.io/'] })),
                version: v.pipe(v.string(), v.metadata({ examples: ['0.1.0'] })),
              }),
            ),
          },
        },
      },
      '400': _400Response,
      '403': _403Response,
      '418': _418Response,
      '429': _429Response,
      '500': _500Response,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
