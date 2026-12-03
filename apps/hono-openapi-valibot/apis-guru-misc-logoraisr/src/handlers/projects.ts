import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ProjectSchema, ProjectRequestSchema, ProjectResponseSchema } from '../components'

export const projectsHandler = new Hono()
  .get(
    '/projects/',
    describeRoute({
      description: "This GET-Method lists the user's projects.",
      operationId: 'projects_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProjectSchema) } },
          description: '',
        },
        '403': { description: 'FORBIDDEN' },
        '404': { description: 'NOT FOUND' },
      },
      summary: 'Get user project list.',
      tags: ['projects'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/',
    describeRoute({
      description: 'This POST-Method creates a new project.',
      operationId: 'projects_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ProjectResponseSchema) } },
          description: '',
        },
        '400': { description: 'BAD REQUEST' },
        '403': { description: 'FORBIDDEN' },
        '404': { description: 'NOT FOUND' },
      },
      summary: 'Create a new project.',
      tags: ['projects'],
    }),
    validator('json', ProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_number/',
    describeRoute({
      description: 'This GET-Method returns a specific project.',
      operationId: 'projects_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProjectSchema) } },
          description: '',
        },
        '403': { description: 'FORBIDDEN' },
        '404': { description: 'NOT FOUND' },
      },
      summary: 'Get project details.',
      tags: ['projects'],
    }),
    validator('param', v.object({ project_number: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
