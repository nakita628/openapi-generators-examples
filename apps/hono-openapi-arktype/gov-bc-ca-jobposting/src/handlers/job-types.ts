import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, JobTypeSchema } from '../components'

export const jobTypesHandler = new Hono().get(
  '/jobTypes',
  describeRoute({
    description:
      "The Job Types endpoint returns details of all of the\njob types defined in WorkBC's Job Board. The response includes the\nid and caption.\n",
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(JobTypeSchema).array()) } },
        description: 'An array of job types',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Unexpected error',
      },
    },
    summary: 'Job Types',
    tags: ['Job Feed'],
  }),
  (c) => { throw new Error('Not implemented') },
)
