import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GrafanaStatusResponseSchema,
  GrafanaFoldersResponseSchema,
  GrafanaDashboardResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const integrationsHandler = new Hono()
  .get(
    '/integrations/grafana/status',
    describeRoute({
      tags: ['Integrations'],
      summary: 'Grafana status',
      operationId: 'grafanaStatusGet',
      responses: {
        '200': {
          description: 'Status',
          content: { 'application/json': { schema: resolver(GrafanaStatusResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/grafana/folders',
    describeRoute({
      tags: ['Integrations'],
      summary: 'Grafana folders',
      operationId: 'grafanaFoldersList',
      responses: {
        '200': {
          description: 'Folders',
          content: { 'application/json': { schema: resolver(GrafanaFoldersResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/grafana/dashboards/:uid',
    describeRoute({
      tags: ['Integrations'],
      summary: 'Grafana dashboard by UID',
      operationId: 'grafanaDashboardGet',
      responses: {
        '200': {
          description: 'Dashboard',
          content: { 'application/json': { schema: resolver(GrafanaDashboardResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', type({ uid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
