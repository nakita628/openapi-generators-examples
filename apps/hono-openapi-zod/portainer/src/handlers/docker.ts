import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ContainersContainerGpusResponseSchema,
  DockerDashboardResponseSchema,
  ImagesImageResponseSchema,
} from '../components'

export const dockerHandler = new Hono()
  .get(
    '/docker/:environmentId/containers/:containerId/gpus',
    describeRoute({
      description: '**Access policy**:',
      operationId: 'dockerContainerGpusInspect',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ContainersContainerGpusResponseSchema) },
          },
        },
        '400': { description: 'Bad request' },
        '404': { description: 'Environment or container not found' },
        '500': { description: 'Internal server error' },
      },
      security: [{ jwt: [] }],
      summary: 'Fetch container gpus data',
      tags: ['docker'],
    }),
    validator(
      'param',
      z.object({
        environmentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        containerId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docker/:environmentId/dashboard',
    describeRoute({
      description: '**Access policy**: restricted',
      operationId: 'dockerDashboard',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DockerDashboardResponseSchema) } },
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal server error' },
      },
      security: [{ jwt: [] }],
      summary: 'Get counters for the dashboard',
      tags: ['docker'],
    }),
    validator(
      'param',
      z.object({
        environmentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docker/:environmentId/images',
    describeRoute({
      description: '**Access policy**:',
      operationId: 'dockerImagesList',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.array(ImagesImageResponseSchema)) } },
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal server error' },
      },
      security: [{ jwt: [] }],
      summary: 'Fetch images',
      tags: ['docker'],
    }),
    validator(
      'param',
      z.object({
        environmentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ withUsage: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
