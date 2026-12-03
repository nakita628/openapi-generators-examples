import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExporterListSchema)) },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ 'org-id': Type.String({ format: 'uuid' }) })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ExporterSchema)) } },
        },
        '400': _400ImproperPayloadResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(CreateExporterRequestSchema)),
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
      toStandardSchemaV1(Type.Object({ otel_exporter_id: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
