import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  FlowWithCursorSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const flowsHandler = new Hono()
  .get(
    '/flows',
    describeRoute({
      summary: 'List flows',
      description:
        'List workflow flows that match the provided filters. If no filters are provided, all flow definitions accessible by the authenticated user are returned.',
      tags: ['Workflow Flows'],
      operationId: 'listFlows',
      responses: {
        '200': {
          description: 'List of flows',
          content: { 'application/json': { schema: resolver(z.array(FlowWithCursorSchema)) } },
        },
        '400': _400BadRequestResponse,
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
        flowSlug: z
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
  .get(
    '/flows/:flowId',
    describeRoute({
      summary: 'Retrieve flow',
      description: 'Retrieve the workflow flow with the provided ID.',
      tags: ['Workflow Flows'],
      operationId: 'getFlow',
      responses: {
        '200': {
          description: 'Flow details',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z.string().meta({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] }),
                  name: z.string(),
                  createdAt: z.iso.datetime({ offset: true }),
                  workflowId: z.string().exactOptional(),
                  workflowVersionId: z.string().exactOptional(),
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
    validator('param', z.object({ flowId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
