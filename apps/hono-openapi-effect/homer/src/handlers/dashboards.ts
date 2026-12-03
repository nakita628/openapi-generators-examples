import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DashboardListResponseSchema)),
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
  .post(
    '/dashboards',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'Create dashboard',
      operationId: 'dashboardsCreate',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IdResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DashboardElementSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DashboardResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dashboardId: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IdResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dashboardId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(DashboardElementSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dashboardId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
