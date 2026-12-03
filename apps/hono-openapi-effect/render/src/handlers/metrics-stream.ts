import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { _400BadRequestResponse, _500InternalServerErrorResponse } from '../components'

export const metricsStreamHandler = new Hono()
  .get(
    '/metrics-stream/:ownerId',
    describeRoute({
      summary: 'Retrieve metrics stream',
      description: 'Returns metrics stream information for the specified workspace.',
      operationId: 'getOwnerMetricsStream',
      tags: ['Metrics'],
      responses: {
        '200': {
          description: 'The metrics stream integration for the owner',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1metrics-stream~1{ownerId}/put/responses/200/content/application~1json/schema',
              },
            },
          },
        },
        '400': _400BadRequestResponse,
        '404': { description: 'metrics stream not found' },
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metrics-stream/:ownerId',
    describeRoute({
      summary: 'Create or update metrics stream',
      description: 'Creates or updates the metrics stream for the specified workspace.',
      operationId: 'upsertOwnerMetricsStream',
      tags: ['Metrics'],
      responses: {
        '200': {
          description: 'metrics stream successfully updated',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ownerId: Schema.String.annotate({ description: 'The ID of the owner' }),
                    provider: Schema.suspend(
                      () =>
                        Paths1metricsStream1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesProvider,
                    ),
                    url: Schema.String.annotate({
                      description: 'The endpoint URL to stream metrics to',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.optionalKey(
            Schema.Literals([
              'BETTER_STACK',
              'GRAFANA',
              'DATADOG',
              'NEW_RELIC',
              'HONEYCOMB',
              'SIGNOZ',
              'GROUNDCOVER',
              'LOGFIRE',
              'CUSTOM',
            ]).annotate({ description: 'Provider to send metrics to' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'The endpoint URL to stream metrics to' }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication token for the metrics stream' }),
          ),
        }).annotate({ description: 'Input for creating or updating a metrics stream' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metrics-stream/:ownerId',
    describeRoute({
      summary: 'Delete metrics stream',
      description: 'Deletes the metrics stream for the specified workspace.',
      operationId: 'deleteOwnerMetricsStream',
      tags: ['Metrics'],
      responses: {
        '204': { description: 'metrics stream integration deleted successfully' },
        '400': _400BadRequestResponse,
        '404': { description: 'metrics stream not found' },
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
