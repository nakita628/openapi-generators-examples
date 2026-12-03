import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { _400BadRequestResponse, _500InternalServerErrorResponse } from '../components'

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
    validator('param', toStandardSchemaV1(Type.Object({ ownerId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    ownerId: Type.String({ description: 'The ID of the owner' }),
                    provider:
                      Paths1metricsStream1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesProvider,
                    url: Type.String({ description: 'The endpoint URL to stream metrics to' }),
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
    validator('param', toStandardSchemaV1(Type.Object({ ownerId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            provider: Type.Optional(
              Type.Union(
                [
                  Type.Literal('BETTER_STACK'),
                  Type.Literal('GRAFANA'),
                  Type.Literal('DATADOG'),
                  Type.Literal('NEW_RELIC'),
                  Type.Literal('HONEYCOMB'),
                  Type.Literal('SIGNOZ'),
                  Type.Literal('GROUNDCOVER'),
                  Type.Literal('LOGFIRE'),
                  Type.Literal('CUSTOM'),
                ],
                { description: 'Provider to send metrics to' },
              ),
            ),
            url: Type.Optional(
              Type.String({ description: 'The endpoint URL to stream metrics to' }),
            ),
            token: Type.Optional(
              Type.String({ description: 'Authentication token for the metrics stream' }),
            ),
          },
          { description: 'Input for creating or updating a metrics stream' },
        ),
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
    validator('param', toStandardSchemaV1(Type.Object({ ownerId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
