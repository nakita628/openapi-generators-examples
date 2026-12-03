import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ ownerId: z.string() })),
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
                z.object({
                  ownerId: z.string().meta({ description: 'The ID of the owner' }),
                  provider: z.lazy(
                    () =>
                      Paths1metricsStream1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesProvider,
                  ),
                  url: z.string().meta({ description: 'The endpoint URL to stream metrics to' }),
                }),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ ownerId: z.string() })),
    validator(
      'json',
      z
        .object({
          provider: z
            .enum([
              'BETTER_STACK',
              'GRAFANA',
              'DATADOG',
              'NEW_RELIC',
              'HONEYCOMB',
              'SIGNOZ',
              'GROUNDCOVER',
              'LOGFIRE',
              'CUSTOM',
            ])
            .meta({ description: 'Provider to send metrics to' })
            .exactOptional(),
          url: z
            .string()
            .meta({ description: 'The endpoint URL to stream metrics to' })
            .exactOptional(),
          token: z
            .string()
            .meta({ description: 'Authentication token for the metrics stream' })
            .exactOptional(),
        })
        .meta({ description: 'Input for creating or updating a metrics stream' }),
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
    validator('param', z.object({ ownerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
