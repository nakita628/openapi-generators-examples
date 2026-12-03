import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ProjectsSchema } from '../components'

export const projectsHandler = new Hono().get(
  '/projects',
  describeRoute({
    description:
      "List of all the projects you're following on CircleCI, with build information organized by branch.\n",
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectsSchema)) },
        },
        description: "List of all the projects you're following on CircleCI\n",
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
