import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const tutorialHandler = new Hono().get(
  '/tutorial',
  describeRoute({
    summary: 'Get started with the Vimeo API',
    description:
      'This method, in conjunction with our [Getting Started](https://developer.vimeo.com/api/guides/start) guide, can\nhelp you learn how to use the Vimeo API.',
    operationId: 'developer_tutorial',
    tags: ['Tutorial\\Essentials'],
    responses: {},
  }),
  (c) => { throw new Error('Not implemented') },
)
