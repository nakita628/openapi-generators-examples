import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ uid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
