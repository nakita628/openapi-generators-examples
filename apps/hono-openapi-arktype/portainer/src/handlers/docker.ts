import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        environmentId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        containerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        environmentId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
          content: {
            'application/json': { schema: resolver(type(ImagesImageResponseSchema).array()) },
          },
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
      type({
        environmentId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'withUsage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
