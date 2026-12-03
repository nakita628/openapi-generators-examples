import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ExporterSchema,
  ExporterListSchema,
  CreateExporterRequestSchema,
  _401InvalidTokenResponse,
  _404EntityNotFoundResponse,
  _500InternalServerErrorResponse,
  _400UnexpectedRequestBodyResponse,
  _400ImproperPayloadResponse,
} from '../components'

export const otelHandler = new Hono()
  .get(
    '/otel/exporters',
    describeRoute({
      operationId: 'listOtelExporters',
      summary: '🧪 List OTLP exporters',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\n[__EXPERIMENTAL__] Returns a list of OTLP exporter configurations for the given organization.',
      tags: ['OTel'],
      responses: {
        '200': {
          description: 'List of OTLP exporters.',
          content: { 'application/json': { schema: resolver(ExporterListSchema) } },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      v.object({
        'org-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/otel/exporters',
    describeRoute({
      operationId: 'createOtelExporter',
      summary: '🧪 Create an OTLP exporter',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\n[__EXPERIMENTAL__] Creates a new OTLP exporter configuration for the given organization. A maximum of 5 exporter configurations are allowed per organization.',
      tags: ['OTel'],
      responses: {
        '201': {
          description: 'OTLP exporter created.',
          content: { 'application/json': { schema: resolver(ExporterSchema) } },
        },
        '400': _400ImproperPayloadResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('json', CreateExporterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/otel/exporters/:otel_exporter_id',
    describeRoute({
      operationId: 'deleteOtelExporter',
      summary: '🧪 Delete an OTLP exporter',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\n[__EXPERIMENTAL__] Deletes an OTLP exporter configuration by ID.',
      tags: ['OTel'],
      responses: {
        '204': { description: 'OTLP exporter deleted.' },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        otel_exporter_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
