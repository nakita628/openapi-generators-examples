import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const loginHandler = new Hono().get(
  '/login',
  describeRoute({
    description:
      'loginStart a logged in session, using an existing WikiPathways account. This function will return an authentication code that can be used to excecute methods that need authentication (e.g. updatePathway).',
    responses: { '200': { description: 'everything ok' } },
    tags: ['User management', 'All functions'],
  }),
  validator(
    'query',
    type({
      name: 'string',
      pass: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
