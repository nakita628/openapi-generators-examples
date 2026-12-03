import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ServiceSchema, ErrorResponse } from '../components'

export const servicesHandler = new Hono()
  .get(
    '/services/',
    describeRoute({
      operationId: 'getServices',
      summary: 'List add-on services',
      tags: ['service'],
      responses: {
        '200': {
          description: 'services',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ServiceSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:addonName',
    describeRoute({
      operationId: 'showService',
      summary: 'Get an add-on service',
      tags: ['service'],
      responses: {
        '200': {
          description: 'services',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:addonName/manifest',
    describeRoute({
      operationId: 'showServiceManifest',
      summary: "Get an add-on service's manifest",
      tags: ['service'],
      responses: {
        '201': {
          description: 'retrieving from provider',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
