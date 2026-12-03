import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { FoundResponse } from '../components'

export const resolveHandler = new Hono().get(
  '/resolve',
  describeRoute({
    responses: { '302': FoundResponse },
    security: [{ AuthHeader: [], ClientId: [] }],
    summary: 'Resolves soundcloud.com URLs to Resource URLs to use with the API.',
    tags: ['miscellaneous'],
  }),
  validator('query', type({ url: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
