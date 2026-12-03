import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ ownerId: v.string() })),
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
                v.object({
                  ownerId: v.pipe(v.string(), v.description('The ID of the owner')),
                  provider: v.lazy(
                    () =>
                      Paths1metricsStream1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesProvider,
                  ),
                  url: v.pipe(v.string(), v.description('The endpoint URL to stream metrics to')),
                }),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', v.object({ ownerId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            provider: v.pipe(
              v.picklist([
                'BETTER_STACK',
                'GRAFANA',
                'DATADOG',
                'NEW_RELIC',
                'HONEYCOMB',
                'SIGNOZ',
                'GROUNDCOVER',
                'LOGFIRE',
                'CUSTOM',
              ]),
              v.description('Provider to send metrics to'),
            ),
            url: v.pipe(v.string(), v.description('The endpoint URL to stream metrics to')),
            token: v.pipe(v.string(), v.description('Authentication token for the metrics stream')),
          }),
        ),
        v.description('Input for creating or updating a metrics stream'),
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
    validator('param', v.object({ ownerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
