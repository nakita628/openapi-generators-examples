import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GrafanaStatusResponseSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GrafanaFoldersResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GrafanaDashboardResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
