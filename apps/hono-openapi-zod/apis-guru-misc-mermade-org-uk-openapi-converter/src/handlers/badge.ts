import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const badgeHandler = new Hono().get(
  '/badge',
  describeRoute({
    description: '',
    operationId: 'getBadge',
    responses: { '301': { description: 'Moved' } },
    summary: "Return a redirect to a badge svg file depending on a source definition's validity",
    tags: ['validation'],
  }),
  validator('query', z.object({ url: z.url() })),
  (c) => { throw new Error('Not implemented') },
)
