import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const submissionsHandler = new Hono().get(
  '/submissions/options/',
  describeRoute({
    description: 'Options required for submitting activity report forms',
    operationId: 'submissions_options_list',
    responses: { '200': { description: '' } },
    tags: ['submissions'],
  }),
  (c) => { throw new Error('Not implemented') },
)
