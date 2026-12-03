import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ ownerId: 'string' })),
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
                type({
                  ownerId: type('string').describe('The ID of the owner'),
                  provider:
                    Paths1metricsStream1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesProvider,
                  url: type('string').describe('The endpoint URL to stream metrics to'),
                }),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', type({ ownerId: 'string' })),
    validator(
      'json',
      type({
        'provider?': type(
          "'BETTER_STACK' | 'GRAFANA' | 'DATADOG' | 'NEW_RELIC' | 'HONEYCOMB' | 'SIGNOZ' | 'GROUNDCOVER' | 'LOGFIRE' | 'CUSTOM'",
        ).describe('Provider to send metrics to'),
        'url?': type('string').describe('The endpoint URL to stream metrics to'),
        'token?': type('string').describe('Authentication token for the metrics stream'),
      }).describe('Input for creating or updating a metrics stream'),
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
    validator('param', type({ ownerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
