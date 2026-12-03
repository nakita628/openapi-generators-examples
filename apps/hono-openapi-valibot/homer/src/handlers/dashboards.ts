import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  IdResponseSchema,
  DashboardElementSchema,
  DashboardResponseSchema,
  DashboardListResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const dashboardsHandler = new Hono()
  .get(
    '/dashboards',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'List dashboards',
      operationId: 'dashboardsList',
      responses: {
        '200': {
          description: 'Dashboards',
          content: { 'application/json': { schema: resolver(DashboardListResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          'page[limit]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          'page[cursor]': v.string(),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'Create dashboard',
      operationId: 'dashboardsCreate',
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(IdResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', DashboardElementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardId',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'Get dashboard',
      operationId: 'dashboardsGet',
      responses: {
        '200': {
          description: 'Dashboard',
          content: { 'application/json': { schema: resolver(DashboardResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', v.object({ dashboardId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dashboards/:dashboardId',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'Update dashboard',
      operationId: 'dashboardsUpdate',
      responses: {
        '200': {
          description: 'Updated',
          content: { 'application/json': { schema: resolver(IdResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', v.object({ dashboardId: v.string() })),
    validator('json', DashboardElementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardId',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'Delete dashboard',
      operationId: 'dashboardsDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', v.object({ dashboardId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
