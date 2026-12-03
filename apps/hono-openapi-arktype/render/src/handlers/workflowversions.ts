import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            'application/json': { schema: resolver(type(WorkflowVersionWithCursorSchema).array()) },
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
      type({
        'ownerId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workflowID?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workflowVersionId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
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
    validator('json', type({ workflowId: 'string', 'commit?': 'string' })),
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
                type({
                  id: 'string',
                  workflowId: 'string',
                  name: 'string',
                  createdAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  status:
                    "'created' | 'building' | 'registering' | 'build_failed' | 'registration_failed' | 'ready'",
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
    validator('param', type({ workflowVersionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
