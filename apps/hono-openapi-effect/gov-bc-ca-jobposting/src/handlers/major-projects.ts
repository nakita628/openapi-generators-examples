import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, MajorProjectSchema } from '../components'

export const majorProjectsHandler = new Hono().get(
  '/majorProjects',
  describeRoute({
    description:
      "The Major Projects endpoint returns details of all of the\nmajor projects defined in WorkBC's Job Board. The response includes the\nid and caption.\n",
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MajorProjectSchema))),
          },
        },
        description: 'An array of major projects',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Unexpected error',
      },
    },
    summary: 'Major Projects',
    tags: ['Job Feed'],
  }),
  (c) => { throw new Error('Not implemented') },
)
