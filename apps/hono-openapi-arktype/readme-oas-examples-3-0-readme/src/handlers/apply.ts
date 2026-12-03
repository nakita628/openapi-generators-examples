import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ApplySchema, JobOpeningSchema } from '../components'

export const applyHandler = new Hono()
  .get(
    '/apply',
    describeRoute({
      operationId: 'getOpenRoles',
      summary: 'Get open roles',
      description: "Returns all the roles we're hiring for at ReadMe!",
      tags: ['Apply to ReadMe'],
      responses: {
        '200': {
          description: "All the roles that we're hiring for.",
          content: { 'application/json': { schema: resolver(type(JobOpeningSchema).array()) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apply',
    describeRoute({
      operationId: 'applyToReadMe',
      summary: 'Submit your application!',
      description:
        'This endpoint will let you apply to a job at ReadMe programatically, without having to go through our UI!',
      tags: ['Apply to ReadMe'],
      responses: { '200': { description: 'You did it!' } },
    }),
    validator('json', ApplySchema),
    (c) => { throw new Error('Not implemented') },
  )
