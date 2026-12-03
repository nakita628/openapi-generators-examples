import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WorkflowVersionWithCursorSchema,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const workflowversionsHandler = new Hono()
  .get(
    '/workflowversions',
    describeRoute({
      summary: 'List workflow versions',
      description: 'List known versions of the workflow service with the provided ID.',
      tags: ['Workflows'],
      operationId: 'listWorkflowVersions',
      responses: {
        '200': {
          description: 'List of workflow versions',
          content: {
            'application/json': { schema: resolver(z.array(WorkflowVersionWithCursorSchema)) },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      z.object({
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workflowID: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workflowVersionId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflowversions',
    describeRoute({
      summary: 'Deploy a workflow version',
      description: 'Creates and deploys a new version of a workflow.',
      tags: ['Workflows'],
      operationId: 'createWorkflowVersion',
      responses: {
        '202': { description: 'Workflow version created' },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('json', z.object({ workflowId: z.string(), commit: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflowversions/:workflowVersionId',
    describeRoute({
      summary: 'Retrieve workflow version',
      description: 'Retrieve the specific workflow service version with the provided ID.',
      tags: ['Workflows'],
      operationId: 'getWorkflowVersion',
      responses: {
        '200': {
          description: 'Workflow version details',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z.string(),
                  workflowId: z.string(),
                  name: z.string(),
                  createdAt: z.iso.datetime({ offset: true }),
                  status: z.enum([
                    'created',
                    'building',
                    'registering',
                    'build_failed',
                    'registration_failed',
                    'ready',
                  ]),
                }),
              ),
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ workflowVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
