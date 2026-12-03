import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        containerId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
          content: { 'application/json': { schema: resolver(v.array(ImagesImageResponseSchema)) } },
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
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          withUsage: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
